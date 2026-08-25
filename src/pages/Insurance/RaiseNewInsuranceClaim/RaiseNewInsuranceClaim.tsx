import { PageWrapper } from "../../../components/StyledComponents/PageWrapper";
import CustomDropDown from "../../../components/CustomDropDown/CustomDropDown";
import CustomInput from "../../../components/CustomInput/CustomInput";
import StyledButton from "../../../components/StyledButton/StyledButton";
import {
  HTMLAttributes,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import "../InsuranceGroup.scss";
import "./RaiseNewInsuranceClaim.scss";
import "./style.scss";
import { trpc } from "../../../utils/trpc";
import { useFormik } from "formik";
import moment from "moment";
import Calendar from "react-calendar";
import { Item, Upload } from "./components/Uploader";
import { getBase64 } from "../../../utils/common.functions";
import axios from "axios";
import { GoogleLocationComponent } from "./components/GoogleLocationComponent";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setCurrentTab } from "../../../utils/redux/InsuranceClaims/insuranceClaimsReducer";
import { useNavigate } from "react-router-dom";
import { FindVehicleRadioSelector } from "../components/FindVehicleRadioSelector";
import PageHeader from "../../../components/PageHeader/PageHeader";
import { PinVehicleLocationField } from "../components/PinVehicleLocationField";
import { ClaimInfo } from "./components/ClaimInfo";
import { InsuranceClaimValidationSchema } from "../validation-schema";

function FlexWrapper({ style, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div style={{ ...style, display: "flex" }} {...props} />;
}

function findVehicleLabelFactory(
  value: InsuranceClaimValidationSchema["find_by"]
) {
  const lookupTable: Record<typeof value, string> = {
    chassis_number: "Chassis Number",
    vehicle_number: "Vehicle Number",
    insurance_number: "Insurance Number",
  };
  return lookupTable[value];
}

function RaiseNewInsuranceClaimV2() {
  const [numberBlur, setNumberBlur] = useState(false);
  const [errors, setErrors] = useState({});
  const [selectCustomDate, setSelectCustomDate] = useState(false);
  const [customDate, setCustomDate] = useState<any>(null);
  const [finalSubmission, setFinalSubmission] = useState(false);
  const [finalSubmissionLoading, setFinalSubmissionLoading] = useState(false);
  const [openGoogleMap, setOpenGoogleMap] = useState(false);
  const [locationName, setLocationName] = useState("-Select-");
  const [calenderOpen, setCalenderOpen] = useState(false);
  const submitClaim = trpc.insurance.createInsuranceClaim.useMutation();
  const getSignedUrl = trpc.insurance.getSignedUrlForUpload.useMutation();
  const formik = useFormik<InsuranceClaimValidationSchema>({
    initialValues: {
      claim_type: "",
      description: "",
      number: "",
      find_by: "chassis_number",
      vehicle_at: "",
      latitude: 0,
      longitude: 0,
      timestamp: "",
      image_paths: [],
      address: "",
    },
    validationSchema: InsuranceClaimValidationSchema,
    onSubmit: handleSubmit,
  });

  useEffect(() => {
    const [error] = Object.values(formik.errors);
    if (error && formik.isSubmitting) {
      if (Array.isArray(error)) toast.error(error[0] as string);
      else toast.error(error as string);
    }
  }, [formik.errors, formik.isSubmitting]);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [files, setFiles] = useState<(Item & { originalFile: File })[]>([]);

  const handleUpload = useCallback(async function (files: FileList | null) {
    if (!files) return;
    const _files = Array.from(files).map(async (file) => ({
      url: await getBase64(file),
      id: Date.now(),
      name: file.name,
      originalFile: file,
    }));
    const fileRawValues = await Promise.all(_files);
    setFiles((prev: any) => [...prev, ...fileRawValues]);
  }, []);
  const handleItemClose = useCallback(function (
    file: Item,
    files: Item[],
    e: any
  ) {
    e.preventDefault();
    const filtered: any[] = files.filter((item) => item.id !== file.id);
    setFiles(filtered);
  },
  []);

  // REASON: errors were not persisting accross renders.
  useEffect(() => {
    setErrors((prev) => ({ ...prev, ...formik.errors }));
  }, [formik.errors]);

  useEffect(() => {
    if (!finalSubmission) return;
    (async () => {
      try {
        await submitClaim.mutateAsync(formik.values as any);
        formik.resetForm();
        dispatch(setCurrentTab(1));
        navigate("/v1/insurance");
      } catch (err) {
      } finally {
        setFinalSubmissionLoading(false);
      }
    })();
  }, [finalSubmission]);

  async function handleSubmit(values: InsuranceClaimValidationSchema) {
    setFinalSubmissionLoading(true);
    try {
      const signedTokens = await Promise.all(
        files.map(async (file) => ({
          signedUrl: await getSignedUrl.mutateAsync({
            type: "insurance_claim",
            fileName: file.originalFile.name,
          }),
          file: file.originalFile,
        }))
      );
      await Promise.all(
        signedTokens.map(
          async (token) =>
            await axios.put(token.signedUrl.url, token.file, {
              headers: { "Content-Type": "application/octet-stream" },
            })
        )
      );
      console.log("signed tokens", signedTokens);
      formik.setFieldValue(
        "image_paths",
        signedTokens.map((token) => token.signedUrl.path)
      );
      setFinalSubmission(true);
    } catch (err) {
      console.log("something went wrong", err);
      setFinalSubmissionLoading(false);
    }
  }

  const validateInsuranceClaimFormNumber =
    trpc.insurance.validateInsuranceClaimFormNumber.useQuery(
      { number: formik.values.number, findBy: formik.values.find_by },
      {
        enabled: numberBlur,
        onSuccess(data : any) {
          if (data.valid === false) {
            formik.setFieldError("number", "Invalid Number");
          } else {
            formik.setFieldError("number", undefined);
          }
        },
      }
    );

  async function handleBlur(e: any) {
    setErrors((prev) => {
      const newState: any = { ...prev };
      delete newState.number;
      return newState;
    });
    setNumberBlur(true);
  }

  const claimTypeOptions = useMemo(
    () => [
      { value: "vehicle damage", label: "Vehicle Damage" },
      { value: "vehicle theft", label: "Vehicle Theft" },
      { value: "injury", label: "Injury" },
    ],
    []
  );

  const vehicleLocationOptions = useMemo(
    () => [
      { value: "hub", label: "Hub" },
      { value: "garage", label: "Garage" },
      { value: "accident_site", label: "Accident Site" },
      { value: "police_station", label: "Police Station" },
    ],
    []
  );

  const eventDate = useMemo(
    () => [{ value: "custom", label: "Select Date" }],
    []
  );

  useEffect(() => {
    if (customDate) {
      formik.handleChange("timestamp")(customDate.toISOString());
      setSelectCustomDate(false);
    }
  }, [customDate]);

  function handleClaimChange(data: any) {
    formik.handleChange("claim_type")(data["value"]);
  }
  const handleVehicleSelectorChange = useCallback((value: any) => {
    formik.handleChange("find_by")(value);
  }, []);

  function claenderDateChange() {
    setCalenderOpen(true);
    setSelectCustomDate(!selectCustomDate);
  }

  const handlePopupClose =(openMap:boolean) =>{
    setOpenGoogleMap(openMap);
  }

  return (
    <PageWrapper className="insurance-claim-wrapper flex-row">
      {openGoogleMap && (
        <GoogleLocationComponent
        onData={(openMap:boolean) =>
          handlePopupClose(openMap)
        }
          lat={0}
          lng={0}
          onSubmit={function (coords, readableCode) {
            formik.setFieldValue("latitude", coords.lat);
            formik.setFieldValue("longitude", coords.lng);
            setOpenGoogleMap(false);
            setLocationName(readableCode);
            formik.setFieldValue("address", readableCode);
          }}
        />
      )}
      <FlexWrapper style={{ flex: "1", flexDirection: "column" }}>
        <PageHeader />
        <form onSubmit={formik.handleSubmit}>
          <FindVehicleRadioSelector
            onChange={handleVehicleSelectorChange}
            selected={formik.values.find_by}
          />
          <FlexWrapper style={{ gap: "1rem", justifyContent: "center" }}>
            <div style={{ flex: "1" }}>
              <CustomDropDown
                controlStyle={{
                  border: formik.errors["claim_type"]
                    ? "1px solid red"
                    : undefined,
                }}
                type="select"
                options={claimTypeOptions}
                onChange={handleClaimChange}
                required
                title="Claim Type"
              />
            </div>
            <div style={{ flex: "1" }}>
              <CustomInput
                className={"insurance-claim-form-number"}
                info={
                  validateInsuranceClaimFormNumber.isFetching
                    ? "verifying..."
                    : undefined
                }
                infoTextClassName={"insurance-info"}
                formikHandler={{ ...formik, errors, touched: { number: true } }}
                placeholder="Ex: 4H3BMHB68B3286050"
                disabled={
                  validateInsuranceClaimFormNumber.isLoading &&
                  validateInsuranceClaimFormNumber.isFetching
                }
                name={"number"}
                value={formik.values.number}
                label={findVehicleLabelFactory(formik.values.find_by)}
                onChange={formik.handleChange}
                onBlur={handleBlur}
                onFocus={() => setNumberBlur(false)}
                required
              />
            </div>
            
          </FlexWrapper>
          <FlexWrapper style={{ gap: "1rem" }}>
            {formik.values.claim_type !== "vehicle theft" ? (
              <div style={{ flex: 1 }}>
              <CustomDropDown
                controlStyle={{
                  border: formik.errors["vehicle_at"]
                    ? "1px solid red"
                    : undefined,
                }}
                title="Where is the vehicle?"
                required
                options={vehicleLocationOptions}
                onChange={(value) =>
                  value?.value &&
                  formik.handleChange("vehicle_at")(value.value)
                }
              />
            </div>
              
            ) : (
              ""
            )}
            <div style={{ flex: 1 }}>
              <PinVehicleLocationField
                className="map-box"
                buttonStyle={{
                  border: formik.errors["address"]
                    ? "1px solid red !important"
                    : undefined,
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setOpenGoogleMap(true);
                }}
                text={locationName}
               
                title={"Pin Vehicle Location"}
              />
            </div>
            {formik.values.claim_type === "vehicle theft" ? (
              
            <div style={{ flex: 1 }} className="uploader-image-claim">
              <div>
              <span style={{ marginBottom: "8px" }}>
                Upload Vehicle Uploads
              </span>
              <Upload
                text={"Upload Vehicle Photo"}
                items={files}
                onUpload={handleUpload}
                onItemClose={handleItemClose}
              />
            </div>
             </div>
            ) : (
              ""
            )}
           
          </FlexWrapper>
          <FlexWrapper style={{ gap: "1rem" }}>
            {/* <div style={{ flex: 1, position: 'relative' }}>
              <CustomDropDown controlStyle={{ border: formik.errors['timestamp'] ? "1px solid red" : undefined }} title="When did it happen?" required options={eventDate} onChange={(value) => {
                if (value?.value === "custom") {
                  setSelectCustomDate(true);
                }
              }} />
              {customDate && (
                <span className={'custom-date'}>{moment(customDate).format('DD-MMM-YYYY')}</span>
              )}
              {selectCustomDate &&
                (
                  <div style={{ position: 'absolute' }}>
                    <Calendar onChange={(value: any) => {
                      setCustomDate(value);
                    }} />
                  </div>
                )
              }
            </div> */}
            <div
              style={{ position: "relative", flex: 1 }}
              className="date-select-field"
            >
              <CustomInput
                label="When did it happen?"
                required
                className={"Date-selector"}
                name="customDate"
                placeholder="Select date"
                value={
                  calenderOpen
                    ? moment(customDate).format("DD-MMM-YYYY")
                    : "Select date"
                }
                iconRight={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    data-name="Layer 1"
                    viewBox="0 0 24 24"
                    id="calendar"
                    height="18px"
                    onClick={claenderDateChange}
                  >
                    <path d="M12,19a1,1,0,1,0-1-1A1,1,0,0,0,12,19Zm5,0a1,1,0,1,0-1-1A1,1,0,0,0,17,19Zm0-4a1,1,0,1,0-1-1A1,1,0,0,0,17,15Zm-5,0a1,1,0,1,0-1-1A1,1,0,0,0,12,15ZM19,3H18V2a1,1,0,0,0-2,0V3H8V2A1,1,0,0,0,6,2V3H5A3,3,0,0,0,2,6V20a3,3,0,0,0,3,3H19a3,3,0,0,0,3-3V6A3,3,0,0,0,19,3Zm1,17a1,1,0,0,1-1,1H5a1,1,0,0,1-1-1V11H20ZM20,9H4V6A1,1,0,0,1,5,5H6V6A1,1,0,0,0,8,6V5h8V6a1,1,0,0,0,2,0V5h1a1,1,0,0,1,1,1ZM7,15a1,1,0,1,0-1-1A1,1,0,0,0,7,15Zm0,4a1,1,0,1,0-1-1A1,1,0,0,0,7,19Z" />
                  </svg>
                }
                onChange={(value) => {
                  formik.handleChange("timestamp")({
                    target: { value: ["value"] ?? moment().toISOString() },
                  } as any);
                }}
              />
              {/* {customDate && (
                <span className={"custom-date"}>
                  {moment(customDate).format("DD-MMM-YYYY")}
                </span>
              )} */}
              {selectCustomDate && (
                <div style={{ position: "absolute" }}>
                  <Calendar
                    onChange={(value: any) => {
                      setCustomDate(value);
                    }}
                  />
                </div>
              )}
            </div>
            <div style={{ flex: 1 }} className="uploader-image-claim">
              {formik.values.claim_type !== "vehicle theft" ? (
                <div>
                  <span style={{ marginBottom: "8px" }}>
                    Upload Vehicle Photos
                  </span>
                  <Upload
                    text={"Upload Vehicle Photo"}
                    items={files}
                    onUpload={handleUpload}
                    onItemClose={handleItemClose}
                  />
                </div>
              ) : (
                ""
              )}
            </div>
          </FlexWrapper>
          <label className="textarea_label">Describe your issue </label>
          <textarea
            style={{
              border: formik.errors["description"]
                ? "1px solid red"
                : undefined,
            }}
            name={"description"}
            className={"desc-field"}
            placeholder={"Write your issue here"}
            value={formik.values.description}
            onChange={formik.handleChange}
          />
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <StyledButton
              loading={finalSubmissionLoading}
              title="Raise claim"
              btnStyle={{ background: "#828282", border: "none" }}
            />
          </div>
        </form>
      </FlexWrapper>
      <FlexWrapper className={"help-container"}>
        <ClaimInfo
          heading={"Know how to file a claim"}
          claimType={formik.values.claim_type}
        />
      </FlexWrapper>
    </PageWrapper>
  );
}

export default RaiseNewInsuranceClaimV2;

// export default RaiseNewInsuranceClaim;
