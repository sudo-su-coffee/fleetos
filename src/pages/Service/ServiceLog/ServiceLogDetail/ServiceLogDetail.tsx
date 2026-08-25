// import "./ServiceDueDetail.scss";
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
import { trpc } from "../../../../utils/trpc";
import { usePagination } from "../../../../hooks/useFleet";
import { useState } from "react";
import { PROTECTED_ROUTES } from "../../../../AppRoutes";
import ServiceDueMultiUpload from "../../ServiceDue/ServiceDueDetail/ServiceDueMultiUpload/ServiceDueMultiUpload";
import ServiceFileUpload from "../../ServiceDue/ServiceDueDetail/ServiceFileUpload/ServiceFileUpload";
import moment from "moment";
export default function ServiceLogDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
 
  const [tablePage, setTablePage] = useState(1);
  const {
    rowsPerPage,
    currentPage,
    order,
    sortField,
  } = usePagination({
    sortField: "requestID",
    order: "asc",
    initialPage: tablePage,
  });
  const ServiceDetailData = trpc.ecosystem.getServiceRequestDetailById.useQuery(
    {
      id: id && parseInt(id),
      limit: rowsPerPage,
      page_no: currentPage,
      sortField: sortField,
      order: order,
    },
    { enabled: !!id }
  );
  const getTagNames = (tagList: any): string => {
    const tagNames = tagList.map((tag: any) => tag.tag.tagName);
    return tagNames.join(", ");
  };
  const detailData = [
    {
      name: "Due Date",
      value: `${moment(ServiceDetailData?.data?.data?.scheduleDate).format(
        // "h:mm A , DD/MM/YYYY "
        "DD/MM/YYYY"
      )}`,
    },
    {
      name: "VIN",
      value: `${ServiceDetailData?.data?.data?.vehicleID || "--"}`,
    },
    {
      name: "City",
      value: `${ServiceDetailData?.data?.data?.vehicleStockMst?.city || "--"}`,
    },
    {
      name: "State",
      value: `${
        ServiceDetailData?.data?.data?.vehicleStockMst?.fleetRequestDetails
          ?.state || "--"
      }`,
    },
    {
      name: "Vehicle Make & Modal",
      value: `${
        ServiceDetailData?.data?.data?.vehicleStockMst?.vehicleModelDetails
          .manufacturer_name || "--"
      } ${
        ServiceDetailData?.data?.data?.vehicleStockMst?.vehicleModelDetails
          .model_name || "--"
      }`,
    },
    {
      name: "Customer",
      value: `${
        ServiceDetailData?.data?.data?.vehicleStockMst?.customerDetails
          ?.org_name || "--"
      }`,
    },
    {
      name: "Odometer reading",
      value: ` ${
        ServiceDetailData?.data?.data?.totalOdometer !== null
          ? ServiceDetailData?.data?.data?.totalOdometer !== 0
            ? `${ServiceDetailData?.data?.data?.totalOdometer} km`
            : `${ServiceDetailData?.data?.data?.vehicleStockMst?.calculatedDashboard?.totalOdometer} km`
          : "--"
      }`,
    },
    {
      name: "Service Number",
      value: `${
        ServiceDetailData?.data?.data?.oemServiceId
          ? ServiceDetailData?.data?.data?.oemServiceId.startsWith(
              ServiceDetailData?.data?.data?.vehicleID
            )
            ? ServiceDetailData?.data?.data?.oemServiceId
                .slice(ServiceDetailData?.data?.data?.vehicleID.length)
                .trim()
            : ServiceDetailData?.data?.data?.oemServiceId
          : "--"
      }`,
    },
    {
      name: "Service Type",
      value: `${
        ServiceDetailData?.data?.data?.requestType !== null &&
        ServiceDetailData?.data?.data?.requestType !== undefined
          ? TRANSLATE[ServiceDetailData?.data?.data?.requestType]
          : "--"
      }`,
    },
    {
      name: "Amount",
      value: `${ServiceDetailData?.data?.data?.amount || "--"}`,
    },
    {
      name: "Part Replacement",
      value: `${
        ServiceDetailData?.data?.data?.serviceRequestDetails.length > 0
          ? "Yes"
          : "No"
      }`,
    },
    //Temporarily removed the Dealer, Tags, and Battery Capacity Report fields from the frontend display.
    // {
    //   name: "Dealer",
    //   value: `${
    //     ServiceDetailData?.data?.data?.dealerName !== null
    //       ? ServiceDetailData?.data?.data?.dealerName
    //       : "--"
    //   }`,
    // },
    // {
    //   name: "Tags",
    //   value: `${
    //     ServiceDetailData?.data?.data?.serviceRequestTags.length > 0
    //       ? getTagNames(ServiceDetailData?.data?.data?.serviceRequestTags)
    //       : "--"
    //   }`,
    // },
    {
      name: "Resolved Date",
      value: `${
        ServiceDetailData?.data?.data?.resolutionDate !== null
          ? moment(ServiceDetailData?.data?.data?.resolutionDate).format(
              "DD/MM/YYYY"
            )
          : "--"
      }`,
    },
    {
      name: "Service Name",
      value: `${
         ServiceDetailData?.data?.data?.serviceRequestDetails[0]?.altCatalogue
              ?.value
          ?? "--"
      }`,
    },

    // {
    //   name: "Battery Capacity Report",
    //   value: `${
    //     ServiceDetailData?.data?.data?.vehicleStockMst?.calculatedDashboard !==
    //       null &&
    //     ServiceDetailData?.data?.data?.vehicleStockMst?.calculatedDashboard
    //       .batteryHealth !== null
    //       ? ServiceDetailData?.data?.data?.vehicleStockMst?.calculatedDashboard
    //           .batteryHealth
    //       : "--"
    //   } `,
    // },
  ];

  const getUrl = trpc.shared.getSignedUrlForUpload.useMutation();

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
              // handleClose();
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
          type: "fleet_request_documents",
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
  const handleClick = () => {
    navigate(PROTECTED_ROUTES.EditServiceLogDetail.path.replaceAll(":id", `${id}`));
  };

  return (
    <>
      <PageWrapper style={{ background: "#fff" }}>
        <PageHeader hideFirst={true} />
        <DarkWrapper style={{ background: "#fff" }}>
          <FlexViewRow>
            <StyledHeader>
              Registration no:{" "}
              {ServiceDetailData?.data?.data?.vehicleStockMst?.reg_no}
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
                onClick={() =>
                  navigate(
                    PROTECTED_ROUTES.HistoryServiceLog.path.replaceAll(
                      ":id",
                      ServiceDetailData?.data?.data?.requestID
                    )
                  )
                }
              />
            </FlexViewRow>
          </FlexViewRow>
          <StyledCard className="ServiceDue_card d-flex gap-2 w-100 grid-6-col">
            {detailData.map((card, index): any => (
              <div key={index} className="">
                <FlexViewRow
                  className={`d-flex flex-column gap-2 align-items-start w-100 ${
                    card.name === "Customer" ? "mt-2" : ""
                  }`}
                >
                  <div className="Due_detail_top_text">{card.name}</div>
                  <div className="Due_detail_top_value" style={{  textTransform: "capitalize"}}>{card.value}</div>
                </FlexViewRow>
              </div>
            ))}
          </StyledCard>
          <div className="d-flex flex-column gap-3">
            <div className="Due_detail_text">Documents</div>
            <FlexViewRow className="gap-4">
              <ServiceFileUpload
                labelTitle="Job Card"
                title="Click to Upload"
                id={"jobCard"}
                className="full-width Due_upload_box px-5 py-2"
                iconStyle={{
                  width: 35,
                  height: 35,
                  color: "#828282",
                  opacity: 0.3,
                  marginTop: "15px",
                }}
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
