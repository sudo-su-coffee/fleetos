import React, { useEffect, useState, useMemo } from "react";
import { RiBatteryChargeLine, RiCloseLine } from "react-icons/ri";
import { PageWrapper } from "../../../components/StyledComponents/PageWrapper";
import { Modal } from "@themesberg/react-bootstrap";
import moment from "moment";
import StyledButton from "../../../components/StyledButton/StyledButton";
import CustomDropDown from "../../../components/CustomDropDown/CustomDropDown";
import isAfter from "date-fns/isAfter";

import { useAuth } from "../../../hooks/useAuth";
import {
  FlexViewCol,
  FlexViewRow,
} from "../../../components/StyledComponents/FlexViewRow";
import { DateRangePicker } from "rsuite";
import { trpc } from "../../../utils/trpc";
import './ChallanDetails.scss'

type Props = {
  show: boolean;
  close: any;
  filter: any;
  onData: (data: any) => void;
};

export default function ChallanDetailsModal({ show, close,filter, onData }: Props) {
  const [showMonthlyReport, setShowMonthlyReport] = useState<Boolean>(true);

  const { user } = useAuth();
  const [usage, setUsage] = useState(false);
  const [reportFilter, setReportFilter] = useState({
    reg_no: "",
    vehicle_category: "" ,
    model_ids: [],
    models: [],
    city: "",
    from_date: "" ,
    to_date: "",
    extra_usage: usage,
    cust_id: null,
    org_name: "",
    amount_range: [null,null] as (number|null)[],
  });

  useEffect(()=>{
    setReportFilter(filter);
  },[filter]);

  const resetData = () => {
    setReportFilter({
      reg_no: "",
      vehicle_category: "" ,
      model_ids: [],
      city: "",
      from_date:"", //moment().startOf("month").format(),
      to_date: "",//moment().endOf("month").format(),
      extra_usage: usage,
      cust_id: null,
      org_name: "",
      amount_range: [null,null],
    });
  };

  const sendDataToParent = (data: any) => {
    onData(data);
    handleClose();
  };
  useEffect(() => {
    const isStartOfMonth = moment(reportFilter.from_date).date() === 1;
    const isEndOfMonth =
      moment(reportFilter.to_date).clone().endOf("month").date() ===
      moment(reportFilter.to_date).date();
    if (isStartOfMonth && isEndOfMonth) {
      setShowMonthlyReport(true);
    } else {
      setShowMonthlyReport(false);
    }
  }, [reportFilter.to_date, reportFilter.from_date]);

  const handleClose = () => {
    close(false);
  };

  //@ts-ignore
  const trpcModelIdsClient = trpc.vehicle.getModalIds;

  //@ts-ignore
  const customers = trpc.customer.getAllFilteredCutomers.useQuery();

  //@ts-ignore
  const idList = trpcModelIdsClient.useQuery();

  //@ts-ignore
  const citiesList = trpc.vehicle.getVehicleCities.useQuery();

  const getCustomerList = (): any[] => {
    const customersNameList: any = [];
    const data: any = customers?.data;

    data?.map((data: any) => {
      customersNameList.push({
        value: data.cust_id,
        label: data.org_name,
      });
    });
    return customersNameList;
  };

  const handleDateRangeChange = (range: any) => {
    if (range && range.length === 2) {
      const fdate = moment(range[0]);
      const tdate = moment(range[1]);

      setReportFilter((prevFilter: any) => ({
        ...prevFilter,
        from_date: fdate.format(),
      }));
      setReportFilter((prevFilter: any) => ({
        ...prevFilter,
        to_date: tdate.format(),
      }));

      handleVehicleDataFilter(fdate.format(), "from_date");
      handleVehicleDataFilter(tdate.format(), "to_date");
    }
  };

  const handleDateRangeClear = () => {
    setReportFilter((prevFilter: any) => ({
      ...prevFilter,
      from_date: "",
      to_date: "",
    }));
  };

  const handleCheckboxChange = (event: any) => {
    const isChecked = event.target.checked;
    setUsage(isChecked);
    setReportFilter((prevFilter: any) => ({
      ...prevFilter,
      extra_usage: isChecked,
    }));
  };

  const endMonth = moment()
    .add(1, "month")
    .startOf("month")
    .format("YYYY-MM-DD");

  const filterDataHandler = (filter: string, type: string) => {
    setReportFilter((prev: any) => {
      const newState = {
        ...prev,
        [`${type}`]: filter,
      };
      return newState;
    });
  };

  const handleVehicleDataFilter = (filter: string, type: string) => {
    filterDataHandler(filter, type);
  };

  const vehicleCategory = useMemo(
    () => [
      { value: "TWO", label: "2W" },
      { value: "THREE", label: "3W" },
      { value: "FOUR", label: "4W" },
      { value: "ALL", label: "ALL" },
    ],
    []
  );

  const getVehicleModels = (): any[] => {
    const ids: any = [];
    const data: any = idList?.data?.data;
    data?.map((id: any) => {
      ids.push({
        value: id?.model_id,
        label: id?.manufacturer_name + " " + id?.model_name,
      });
    });
    return ids;
  };

  const selectedVehicleCategory = useMemo(() => {
    return vehicleCategory.find(category => category.value === reportFilter.vehicle_category) || {};
  }, [reportFilter.vehicle_category, vehicleCategory]);

  const getCitiesList = (): any[] => {
    const data: any = citiesList?.data?.data;
    const citiesDropdownValues =
      data?.map((city: string) => ({
        value: city,
        label: city,
      })) || [];
    return [
      {
        value: undefined,
        label: "All",
      },
      ...citiesDropdownValues,
    ];
  };

  return (
    <PageWrapper>
      <Modal
        size="lg"
        as={Modal.Dialog}
        centered
        show={show}
        onHide={handleClose}
      >
        <Modal.Header
          className="px-4 pt-4 d-flex justify-content-between align-items-center"
          // style={{ margin: "0rem 1.3rem 0rem 1.3rem" }}
        >
          <Modal.Title className="h6 font-med-500-20-24 font-accent">
            Filter
          </Modal.Title>
          <RiCloseLine
            style={{ width: 24, height: 24, cursor: "pointer" }}
            onClick={handleClose}
          />
        </Modal.Header>
        <Modal.Body className="px-4">
          <div className="d-flex flex-column gap-2">
            <FlexViewRow className="gap-3 align-items-start w-100">
              <div className="w-100">
              <CustomDropDown
                className="full-width w-100"
                title="Make & Model"
                titleClass="font-bold-600-14-17 color-555459"
                containerStyle={{
                  zIndex: 1,
                }}
                options={getVehicleModels()}
                isMulti
                value={reportFilter?.model_ids?.map((id: any) => {
                    const data = idList?.data?.data?.filter(
                      (dataid: any) => dataid?.model_id === id
                    )[0];
                    if (data) {
                      return {
                        value: data?.model_id,
                        label: data?.manufacturer_name + " " + data?.model_name,
                      };
                    }
                  })}
                  onChange={(option) => {
                    const labels: any = [];
                    option.map((value) => labels.push(value?.label))
                    // to show the models chosen as filter in the pills
                    handleVehicleDataFilter(
                      labels.length ? labels : [],
                      "models"
                    );
                    // to send the ids as filter in the List API
                    const ids: any = [];
                    option.map((id) => ids.push(id?.value));
                    handleVehicleDataFilter(
                      ids.length ? ids : [],
                      "model_ids"
                    );
                  }}
              />
              </div>
             
              <div className="date-range-picker w-100">
                <p
                  style={{
                    fontFamily: "Inter",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    lineHeight: "1.08rem",
                    marginBottom: "0.35rem",
                  }}
                >
                  Date Range
                </p>

                <div className="ReportDatePicker">
                  <DateRangePicker
                    editable={false}
                    appearance="default"
                    showOneCalendar
                    // disabledDate={(date: any) =>
                    //   isAfter(date, new Date(endMonth))
                    // }
                    placeholder="Select Range"
                    onChange={handleDateRangeChange}
                    onClean={handleDateRangeClear}
                    value={
                      reportFilter.from_date !== "" ||
                      reportFilter.to_date !== ""
                        ? [
                            moment(reportFilter.from_date).toDate(),
                            moment(reportFilter.to_date).toDate(),
                          ]
                        : null
                    }
                    ranges={[]}
                    // style={{ width: }}
                  />
                </div>
              </div>
            </FlexViewRow>
            <FlexViewRow className="gap-3">
              <div className="w-100">
              <CustomDropDown
                className="full-width"
                title="City"
                titleClass="font-bold-600-14-17 color-555459"
                containerStyle={{
                  zIndex: 1,
                }}
                options={getCitiesList()}
                value={{
                  value: reportFilter.city === "" ? "All" : reportFilter.city,
                  label: reportFilter.city === "" ? "All" : reportFilter.city,
                }}
                onChange={(option: any) => {
                  handleVehicleDataFilter(
                    option.value === "All" ? null : option.value,
                    "city"
                  );
                }}
              />
              </div>
           
              <div className="w-100">
              <CustomDropDown
                className="full-width"
                title="Vehicle Category"
                titleClass="font-bold-600-14-17 color-555459"
                containerStyle={{
                  zIndex: 1,
                }}
                options={vehicleCategory}
                value={{
                  value: reportFilter.vehicle_category ,
                  label: reportFilter.vehicle_category === "TWO" ? "2W" : reportFilter.vehicle_category === "THREE" ? "3W" : reportFilter.vehicle_category === "FOUR" ? "4W" : 'ALL'
                }}
                onChange={(option: any) => {
                  setReportFilter((prevFilter: any) => ({
                    ...prevFilter,
                    vehicle_category: option.value,
                  }));
                }}
              />
              </div>

            
            </FlexViewRow>
            <FlexViewRow className="gap-3">
              {user?.accessType === 1 && (
                <>
                    <FlexViewRow className="w-100">
                      <div className="w-100">
                      <CustomDropDown
                  className="full-width"
                  title="Customer"
                  placeholder="Select..."
                  titleClass="font-bold-600-14-17 color-555459"
                  containerStyle={{
                    zIndex: 1,
                  }}
                  options={getCustomerList()}
                  value={{
                    value: reportFilter.cust_id,
                    label: reportFilter.org_name === "" || reportFilter.cust_id === null ? "Select" : reportFilter.org_name,
                  }}
                  onChange={(option: any) => {
                    handleVehicleDataFilter(option.value, "cust_id");
                    handleVehicleDataFilter(option.label, "org_name");
                  }}
                />
                      </div>
                  
                    </FlexViewRow>
                <FlexViewRow className="w-100">
                    <div className="d-flex flex-column gap-1 justify-content-start">
                        <p className="rangeTitle">Amount Range</p>
                        <FlexViewRow className="gap-2">
                            <input 
                              className="rangeInputs w-100" 
                              type="number" 
                              placeholder="min"
                              value={(reportFilter.amount_range[0] ? Number(reportFilter.amount_range[0]): '')}
                              onChange={(event:any)=>{
                                event.target.value ? 
                                setReportFilter((prevFilter: any) => ({
                                  ...prevFilter,
                                  amount_range: [Number(event.target.value),reportFilter.amount_range[1] ?? ''],
                                })): 
                                setReportFilter((prevFilter: any) => ({
                                  ...prevFilter,
                                }));
                              }}
                            />
                            to
                            <input 
                              className="rangeInputs w-100" 
                              type="number" 
                              placeholder="max"
                              value={(reportFilter.amount_range[1] ? Number(reportFilter.amount_range[1]): '')}
                              onChange={(event:any)=>{
                                event.target.value ? 
                                setReportFilter((prevFilter: any) => ({
                                  ...prevFilter,
                                  amount_range: [reportFilter.amount_range[0] ?? 0, Number(event.target.value)],
                                })): setReportFilter((prevFilter: any) => ({
                                  ...prevFilter,
                                }));
                              }}
                            />
                        </FlexViewRow>
                    </div>
                </FlexViewRow>
                </>
              )}
              {/* {showMonthlyReport && (
                <div
                  style={{ display: "flex", gap: "0.5rem" }}
                  className="w-100"
                >
                  <p className="ExtraUsage_p">Extra Usage</p>
                  <input
                    type="checkbox"
                    checked={usage}
                    onChange={handleCheckboxChange}
                  />
                </div>
              )} */}
            </FlexViewRow>
            <FlexViewRow
              style={{
                width: "97%",
                justifyContent: "flex-end",
              }}
            >
              <StyledButton
                title="Clear All"
                className="outline button-clear"
                style={{ marginRight: "2.3rem" }}
                onClick={resetData}
              />
              <StyledButton
                title="Apply"
                className="button-padding"
                onClick={() => sendDataToParent(reportFilter)}
              />
            </FlexViewRow>
          </div>
        </Modal.Body>
      </Modal>
    </PageWrapper>
  );
}
