import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../../../../components/PageHeader/PageHeader";
import StyledButton from "../../../../components/StyledButton/StyledButton";
import { FlexViewRow } from "../../../../components/StyledComponents/FlexViewRow";
import { PageWrapper } from "../../../../components/StyledComponents/PageWrapper";
import { StyledCard } from "../../../../components/StyledComponents/StyledCard";
import {
  DarkWrapper,
  StyledHeader,
} from "../../../../components/StyledComponents/StyledHeader";
import { TRANSLATE } from "../../../../data/constants";
import { PROTECTED_ROUTES } from "../../../../AppRoutes";
import { trpc } from "../../../../utils/trpc";
import "./ServiceDueDetail.scss";
import ServiceDueMultiUpload from "./ServiceDueMultiUpload/ServiceDueMultiUpload";
import moment from "moment";
import ServiceFileUpload from "./ServiceFileUpload/ServiceFileUpload";

export default function ServiceDueDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const ServiceDetailData = trpc.ecosystem.getServiceRequestDetailById.useQuery(
    {
      id: id && parseInt(id),
    },
    { enabled: !!id }
  );
  const handleClick = () => {
    navigate(PROTECTED_ROUTES.EditServiceDueDetail.path.replaceAll(":id", `${id}`));
  };
  const detailData = [
    {
      name: "VIN",
      value: `${ServiceDetailData?.data?.data?.vehicleID ?? "--"}`,
    },
    {
      name: "City",
      value: `${ServiceDetailData?.data?.data?.vehicleStockMst.city ?? "--"}`,
    },
    {
      name: "Customer",
      value: `${
        ServiceDetailData?.data?.data?.vehicleStockMst.customerDetails
          .org_name ?? "--"
      }`,
    },
    {
      name: "Paid/Free",
      value: `${
        ServiceDetailData?.data?.data?.paymentStatus !== null &&
        ServiceDetailData?.data?.data?.paymentStatus !== undefined
          ? TRANSLATE[ServiceDetailData?.data?.data?.paymentStatus]
          : "--"
      }`,
    },
    {
      name: "Service type",
      value: `${
        ServiceDetailData?.data?.data?.requestType !== null &&
        ServiceDetailData?.data?.data?.requestType !== undefined
          ? TRANSLATE[ServiceDetailData?.data?.data?.requestType]
          : "--"
      }`,
    },
    {
      name: "Due Date",
      value: `${moment(ServiceDetailData?.data?.data?.scheduleDate).format(
        "DD/MM/YYYY"
      )}`,
    },
    {
      name: "Days Pending",
      value: `${
        moment(ServiceDetailData?.data?.data?.scheduleDate).format("YYYY-MM-DD") > moment(new Date()).format("YYYY-MM-DD")
          ? moment(ServiceDetailData?.data?.data?.scheduleDate).diff(
              moment(),
              "days"
            )
          : 0
      } days`,
    },
    {
      name: "Odometer reading",
      value: `${
        ServiceDetailData?.data?.data?.vehicleStockMst?.calculatedDashboard !==
          null &&
        ServiceDetailData?.data?.data?.vehicleStockMst?.calculatedDashboard
          ?.totalOdometer !== null
          ? ServiceDetailData?.data?.data?.vehicleStockMst?.calculatedDashboard
              ?.totalOdometer
          : "--"
      }`,
    },
    {
      name: "Last Service Date",
      value: `${
        ServiceDetailData?.data?.data?.serviceLogs?.length > 0
          ? ServiceDetailData?.data?.data?.serviceLogs?.[0]?.resolutionDate
          : "--"
      }`,
    },
    {
      name: "On-time service record",
      value: `${ServiceDetailData?.data?.onTimeServiceRequestPercentage}%`,
    },
    {
      name: "Service Completion Date",
      value: `${
        ServiceDetailData?.data?.data?.resolutionDate !== null
          ? moment(ServiceDetailData?.data?.data?.resolutionDate).format(
              "DD/MM/YYYY"
            )
          : "--"
      }`,
    },
    {
      name: "Downtime",
      value: "--",
    },
  ];
//ts-ignore
  const getUrl = trpc.shared.getSignedUrlForUpload.useMutation();
//ts-ignore
  const DocumentApi =
    trpc.ecosystem.updateServiceRequestDetailById.useMutation();
  const mappedImages = ServiceDetailData?.data?.data?.serviceRequestImages.map(
    (item: any) => item.signedUrl
  );
  const AllImages = ServiceDetailData?.data?.data?.serviceRequestImages.map(
    (item: any) => item.image
  );
  const fileTypes = ".pdf";
  const imageTypes = ".png, .jpg, .jpeg";
  const getSignedUrlByDocumentLink = (documentType: string): string | null => {
    const document =
      ServiceDetailData?.data?.data?.serviceRequestDocuments?.find(
        (doc: any) => doc.documentType === documentType
      );

    return document ? document.signedUrl : "";
  };
  const getSignedUrlByDocumentType = (documentType: string): string | null => {
    const document =
      ServiceDetailData?.data?.data?.serviceRequestDocuments?.find(
        (doc: any) => doc.documentType === documentType
      );

    return document ? document.documentLink : "";
  };
  const formik = useFormik({
    enableReinitialize: true,
    // validationSchema: FleetDocumentSchema,
    validateOnMount: true,
    initialValues: {
      jobCard: getSignedUrlByDocumentType("Job Card") ?? "",
      estimate: getSignedUrlByDocumentType("Estimate") ?? "",
      invoice: getSignedUrlByDocumentType("Invoice") ?? "",
      auditReport: getSignedUrlByDocumentType("Audit Report") ?? "",
      vehiclePhotos: AllImages ?? [],
    },
    onSubmit: async (values: any) => {
      try {
        const vehicleImage =
          values.vehiclePhotos.length > 0
            ? await Promise.all(
                values.vehiclePhotos.map(async (item: any) => ({
                  link:
                    item.type !== undefined
                      ? await uploadAndCommitFile(item)
                      : item,
                  type: "Vehicle Image",
                }))
              )
            : [];
        const documents = [
          ...(values.jobCard && values.jobCard !== ""
            ? [
                {
                  link: values?.jobCard?.type
                    ? await uploadAndCommitFile(values.jobCard)
                    : values.jobCard,
                  type: "Job Card",
                },
              ]
            : []),
          ...(values.estimate && values.estimate !== ""
            ? [
                {
                  link: values?.estimate?.type
                    ? await uploadAndCommitFile(values.estimate)
                    : values.estimate,
                  type: "Estimate",
                },
              ]
            : []),
          ...(values.invoice && values.invoice !== ""
            ? [
                {
                  link: values?.invoice?.type
                    ? await uploadAndCommitFile(values.invoice)
                    : values.invoice,
                  type: "Invoice",
                },
              ]
            : []),
          ...(values.auditReport && values.auditReport !== ""
            ? [
                {
                  link: values?.auditReport?.type
                    ? await uploadAndCommitFile(values.auditReport)
                    : values.auditReport,
                  type: "Audit Report",
                },
              ]
            : []),
        ];

        await DocumentApi.mutateAsync(
          {
            requestId: id && parseInt(id),
            documents: documents,
            images: vehicleImage,
          },
          {
            onSuccess: (data: any) => {
              ServiceDetailData.refetch();
              console.log("data", data);
            },
          }
        );
      } catch (error) {
        console.log("error", error);
      }
    },
  });
  const uploadAndCommitFile = (file: any): Promise<string> => {
    if (file && file.name !== "") {
      return new Promise(async (resolve, reject) => {
        let testData = await getUrl.mutateAsync({
          fileName: file.name ?? file,
          type: "service_request_documents",
        });
        const headers = new Headers();
        headers.append("Content-Type", "application/octet-stream");
        let resp = await new Promise((resolve, reject) => {
          const xhr = new window.XMLHttpRequest();
          console.log(xhr);
          xhr.open("PUT", testData.url);
          xhr.onload = resolve;
          xhr.onerror = reject;
          xhr.setRequestHeader("Content-Type", "application/octet-stream");
          xhr.send(file);
        });

        resolve(testData?.path);
      });
    } else {
      return Promise.resolve("");
      // return null;
    }
  };
  const handleFileUpload = async (name: string, file: File) => {
    formik.setFieldValue(`${name}`, file);
    formik.handleSubmit();
  };

  function extractFilename(inputString: any) {
    if (typeof inputString === "string") {
      const parts = inputString?.split("/");
      const lastPart = parts[parts?.length - 1];
      const firstUnderscoreIndex = lastPart?.indexOf("_");
      if (firstUnderscoreIndex !== -1) {
        return lastPart?.substring(firstUnderscoreIndex + 1);
      } else {
        return lastPart;
      }
    } else {
      return "";
    }
  }

  const handleFileMultiUpload = async (name: string, files: File[]) => {
    if (name === "vehiclePhotos") {
      // Check if all elements of files are not in AllImages
      const isNewFilesValid = files.every((file) => !AllImages.includes(file));

      if (files.length === 1 && isNewFilesValid) {
        formik.setFieldValue(name, [...formik.values.vehiclePhotos, ...files]);
      } else {
        formik.setFieldValue(name, [...files]);
      }

      formik.handleSubmit();
    } else {
      // For single file fields
      formik.setFieldValue(name, files[0]);
      formik.handleSubmit();
    }
  };

  return (
    <>
      <PageWrapper style={{ background: "#fff" }}>
        <PageHeader hideFirst={true}/>
        <DarkWrapper style={{ background: "#fff" }}>
          <FlexViewRow>
            <StyledHeader>
              Registration No: {ServiceDetailData?.data?.data?.vehicleStockMst?.reg_no}
            </StyledHeader>
            <FlexViewRow className="gap-3">
            <StyledButton
              title="Edit Details"
              btnWrapperClass="Report-btnn"
              onClick={handleClick}
            />
            <StyledButton
              title="Service History"
              btnWrapperClass="Report-btnn"
              onClick={()=>navigate(PROTECTED_ROUTES.HistoryServiceDue.path.replaceAll(":id", ServiceDetailData?.data?.data?.requestID))}

            />
            </FlexViewRow>
            
          </FlexViewRow>
          <StyledCard className="ServiceDue_card d-flex gap-2 w-100 grid-6-col">
            <div style={{
              display: 'grid',
              gridTemplateColumns: "repeat(4, 1fr)",
              width: '100%',
              gap: '1rem'
            }}> {detailData.map((card, index): any => (
              <div key={index}
              >
                <FlexViewRow className={`d-flex flex-column gap-2 align-items-start w-100  ${card.name === "Customer" ? "mt-2":""}`}>
                  <div className="Due_detail_top_text">{card.name}</div>
                  <div className="Due_detail_top_value">{card.value}</div>
                </FlexViewRow>
              </div>
            ))}
            </div>
          </StyledCard>
          <div className="d-flex flex-column gap-3">
            <div className="Due_detail_text">Documents</div>
            <FlexViewRow className="gap-4">
              <ServiceFileUpload
                labelTitle="Job Card"
                title="Tap to Upload"
                id={"jobCard"}
                className="full-width Due_upload_box px-5 py-2"
                iconStyle={{
                  width: 35,
                  height: 35,
                  color: "#828282",
                  opacity: 0.3,
                  marginTop: "15px",
                }}
                url={getSignedUrlByDocumentLink("Job Card")}
                selectedFile={formik.values.jobCard}
                fileType={fileTypes}
                value={extractFilename(formik.values.jobCard)}
                onFileSelect={(files: File[]) =>
                  handleFileUpload("jobCard", files[0])
                }
              />
              <ServiceFileUpload
                labelTitle="Estimate"
                title="Tap to Upload"
                id={"estimate"}
                className="full-width Due_upload_box px-5 py-2"
                iconStyle={{
                  width: 35,
                  height: 35,
                  color: "#828282",
                  opacity: 0.3,
                  marginTop: "15px",
                }}
                selectedFile={formik.values.estimate}
                url={getSignedUrlByDocumentLink("Estimate")}
                fileType={fileTypes}
                value={extractFilename(formik.values.estimate)}
                onFileSelect={(files: File[]) =>
                  handleFileUpload("estimate", files[0])
                }
              />
              <ServiceFileUpload
                labelTitle="Invoice"
                title="Tap to Upload"
                id={"invoice"}
                className="full-width Due_upload_box px-5 py-2"
                iconStyle={{
                  width: 35,
                  height: 35,
                  color: "#828282",
                  opacity: 0.3,
                  marginTop: "15px",
                }}
                selectedFile={formik.values.invoice}
                url={getSignedUrlByDocumentLink("Invoice")}
                fileType={fileTypes}
                value={extractFilename(formik.values.invoice)}
                onFileSelect={(files: File[]) =>
                  handleFileUpload("invoice", files[0])
                }
              />
              <ServiceFileUpload
                labelTitle="Audit Report"
                title="Tap to Upload"
                id={"auditReport"}
                className="full-width Due_upload_box px-5 py-2"
                iconStyle={{
                  width: 35,
                  height: 35,
                  color: "#828282",
                  opacity: 0.3,
                  marginTop: "15px",
                }}
                selectedFile={formik.values.auditReport}
                url={getSignedUrlByDocumentLink("Audit Report")}
                fileType={fileTypes}
                value={extractFilename(formik.values.auditReport)}
                onFileSelect={(files: File[]) =>
                  handleFileUpload("auditReport", files[0])
                }
              />
            </FlexViewRow>
            <FlexViewRow>
              <ServiceDueMultiUpload
                labelTitle="Vehicle Photos"
                title="Tap to Upload"
                id={"vehiclePhotos"}
                className="full-width Due_upload_box px-5 py-2"
                iconStyle={{
                  width: 35,
                  height: 35,
                  color: "#828282",
                  opacity: 0.3,
                  marginTop: "15px",
                }}
                multiple
                fileType={imageTypes}
                selectedFiles={mappedImages}
                value={formik.values.vehiclePhotos}
                onFileSelect={(files: File[]) =>
                  handleFileMultiUpload("vehiclePhotos", files)
                }
              />
            </FlexViewRow>
          </div>
        </DarkWrapper>
      </PageWrapper>
    </>
  );
}
