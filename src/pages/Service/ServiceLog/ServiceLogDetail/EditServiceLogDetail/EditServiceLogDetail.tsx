import { useFormik } from "formik";
import { useParams } from "react-router-dom";
import CustomDropDown from "../../../../../components/CustomDropDown/CustomDropDown";
import CustomInput from "../../../../../components/CustomInput/CustomInput";
import PageHeader from "../../../../../components/PageHeader/PageHeader";
import StyledButton from "../../../../../components/StyledButton/StyledButton";
import { FlexViewRow } from "../../../../../components/StyledComponents/FlexViewRow";
import { PageWrapper } from "../../../../../components/StyledComponents/PageWrapper";
import { DarkWrapper } from "../../../../../components/StyledComponents/StyledHeader";
import { trpc } from "../../../../../utils/trpc";
import { useMemo } from "react";

export default function EditServiceLogDetail() {
  const { id } = useParams();
  const ServiceDetailData = trpc.ecosystem.getServiceRequestDetailById.useQuery(
    {
      id: id && parseInt(id),
    },
    { enabled: !!id }
  );
  const PaymentStatus = useMemo(
    () => [
      { value: "paid", label: "Paid" },
      { value: "pending", label: "Pending" },
      { value: "free", label: "Free" },
    ],
    []
  );
  const ServiceType = useMemo(
    () => [
      { value: "scheduledMaintenance", label: "Scheduled Maintenance" },
      { value: "unscheduledMaintenance", label: "Unscheduled Maintenance" },
      { value: "accident", label: "Accident" },
      { value: "roadsideAssistence", label: "Roadside Assistence" },
      { value: "breakdown", label: "Breakdown" },
      { value: "ticketService", label: "Ticket Service" },
      { value: "generalService", label: "General Service" },
      { value: "other", label: "Other" },
    ],
    []
  );

  const getLabelFromValue = (value: any) => {
    const selectedOption = ServiceType.find(
      (option: any) => option.value === value
    );
    return selectedOption ? selectedOption.label : "";
  };
  const RequestApi =
    trpc.ecosystem.updateServiceRequestDetailById.useMutation();

  const formik = useFormik({
    enableReinitialize: true,
    // validationSchema: CommercialTermSchema,
    validateOnMount: true,
    initialValues: {
      paymentStatus: ServiceDetailData?.data?.data?.paymentStatus ?? "",
      odometerReading: ServiceDetailData?.data?.data?.totalOdometer ?? "",
      serviceType: ServiceDetailData?.data?.data?.requestType ?? "",
      Tags: "",
      TagsName: "",
    },

    onSubmit: async (values: any) => {
      try {
        const vehicleImage =
          ServiceDetailData?.data?.data?.serviceRequestImages.length > 0
            ? ServiceDetailData?.data?.data?.serviceRequestImages.map(
                (item: any) => ({
                  link: item.image,
                  type: "Vehicle Image",
                })
              )
            : [];
        const AllDocument =
          ServiceDetailData?.data?.data?.serviceRequestDocuments.length > 0
            ? ServiceDetailData?.data?.data?.serviceRequestDocuments.map(
                (item: any) => ({
                  link: item.documentLink,
                  type: item.documentType,
                })
              )
            : [];
        await RequestApi.mutateAsync(
          {
            requestId: id && parseInt(id),
            documents: AllDocument,
            images: vehicleImage,
            paymentStatus: values.paymentStatus,
            totalOdometer: parseInt(values.odometerReading),
            requestType: values.serviceType,
            tags: [
              {
                tagName: values.TagsName,
                tagDetails: values.Tags,
              },
            ],
          },
          {
            onSuccess: (response: any) => {
              console.log(response);
            },
          }
        );
      } catch (error) {
        console.log("error", error);
      }
    },
  });
  return (
    <>
      <PageWrapper style={{ background: "#fff" }}>
        <PageHeader hideFirst={true} />
        <DarkWrapper style={{ background: "#fff" }}>
          <div
            style={{ color: "#555459", fontSize: "14px", marginBottom: "1rem" }}
          >
            Edit Details
          </div>
          <FlexViewRow
            style={{
              alignItems: "center",
              justifyContent: "space-between",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr ",
              gap: "1rem  1rem",
              width: "100%",
              marginBottom: "1rem",
            }}
          >
            <div className="grid-item">
              <CustomDropDown
                className="full-width"
                title="Payement Status"
                required
                titleClass="font-bold-600-14-17 color-555459"
                containerStyle={{
                  zIndex: 1,
                }}
                options={PaymentStatus}
                value={{
                  value: formik.values.paymentStatus,
                  label:
                    formik.values.paymentStatus === "paid"
                      ? "Paid"
                      : formik.values.paymentStatus === "free"
                      ? "Free"
                      : "Pending",
                }}
                onChange={async (option: any) => {
                  formik.setFieldValue("paymentStatus", option?.value);
                }}
                onBlur={formik.handleBlur("paymentStatus")}
              />
            </div>
            <div className="grid-item">
              <CustomDropDown
                className="full-width"
                title="Service Type"
                required
                titleClass="font-bold-600-14-17 color-555459"
                containerStyle={{
                  zIndex: 1,
                }}
                options={ServiceType}
                value={{
                  value: formik.values.serviceType,
                  label: getLabelFromValue(formik.values.serviceType),
                }}
                onChange={async (option: any) => {
                  formik.setFieldValue("serviceType", option?.value);
                }}
                onBlur={formik.handleBlur("serviceType")}
              />
            </div>
            <div className="grid-item">
              <CustomInput
                label="Odometer reading"
                name="odometerReading"
                required
                inputClassName=" inputField-radius bg-white"
                labelClassName="font-bold-600-14-17 text-555459"
                id="odometerReading"
                rightUnit="Km"
                placeholder="Enter Reading"
                value={formik.values.odometerReading}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.odometerReading &&
                  formik.errors.odometerReading
                }
              />
            </div>
          </FlexViewRow>
          <FlexViewRow
            style={{
              alignItems: "center",
              justifyContent: "space-between",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr ",
              gap: "1rem  1rem",
              width: "100%",
              marginBottom: "1rem",
            }}
          ></FlexViewRow>
          <StyledButton
            title="Apply changes"
            onClick={formik.handleSubmit}
            className="secondary mt-5"
          />
        </DarkWrapper>
      </PageWrapper>
    </>
  );
}
