import { Modal } from "@themesberg/react-bootstrap";
import { useState, useEffect } from "react";
import { RiCloseLine } from "react-icons/ri";
import { DateRangePicker } from "rsuite";
import CustomDropDown from "../../../components/CustomDropDown/CustomDropDown";
import { Slider } from "@mui/material";
import StyledButton from "../../../components/StyledButton/StyledButton";
import { FlexViewRow } from "../../../components/StyledComponents/FlexViewRow";
import { PageWrapper } from "../../../components/StyledComponents/PageWrapper";
import "../NewAlerts.scss";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { DateRange } from "rsuite/esm/DateRangePicker";
type Props = {
  show: boolean;
  onClose: any;
  onData: (data: any, labels: any) => void;
  filter?: any;
  filterUpdate?: any;
  labelUpdate?: any;
  dateRangeForInsuranceRenewal?: boolean;
};
export default function VehicleFaultModal({
  show,
  onClose,
  onData,
  filter,
  filterUpdate,
  labelUpdate,
  dateRangeForInsuranceRenewal=false,
}: Props) {
  const location = useLocation();
  const [reportFilter, setReportFilter] = useState<any>({
    additional_filters: {},
  });
  const [filtersWithLabel, setFiltersWithLabel] = useState<any>({
    additional_filters: {},
  });
  const [sliderValue, setSliderValue] = useState<any>([0, 0]);
  const [message, setMessage] = useState("");
  const [minValue, setMinValue] = useState(1);
  const [maxValue, setMaxValue] = useState(50);

  useEffect(() => {
    setReportFilter(filterUpdate);
    setFiltersWithLabel(labelUpdate);
  }, [filterUpdate, labelUpdate]);
  const getCustomOptions = (options: any[]) =>
    options?.map((option: any) => ({
      value: option.enum_value ? option.enum_value : "",
      label: option.display_value ? option.display_value : "",
    }));

  const handleClose = () => {
    onClose();
  };

  const handleFilterUpdate = (
    filterLabels: any,
    filterValue: any,
    filterName: string,
    _type: string
  ) => {
    if (filterName.startsWith("additional")) {
      const keyName = filterName.split(".")[1];
      setReportFilter((prevData: any) => ({
        ...prevData,
        additional_filters: {
          ...prevData.additional_filters,
          [keyName]: filterValue,
        },
      }));
      setFiltersWithLabel((prevData: any) => ({
        ...prevData,
        additional_filters: {
          ...prevData.additional_filters,
          [keyName]: filterLabels,
        },
      }));
    } else {
      setReportFilter((prevData: any) => ({
        ...prevData,
        [filterName]: filterValue,
      }));
      setFiltersWithLabel((prevData: any) => ({
        ...prevData,
        [filterName]: filterLabels,
      }));
    }
  };

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const message = queryParams.get("message") || "";
    setMessage(message);
    if (message === "Deep Discharge") {
      setMinValue(1);
      setMaxValue(500);
    } else if (message === "Low Utilization") {
      setMinValue(1);
      setMaxValue(40000);
    } else if (message === "Vehicles Offline") {
      setMinValue(1);
      setMaxValue(100);
    } else {
      setMinValue(1);
      setMaxValue(50);
    }
  }, [location]);

  const handleSliderFilerUpdate = (filterValue: any, keyName: string) => {
    if (keyName.startsWith("additional_fields")) {
      let key = keyName.split(".")[1];

      setReportFilter((prevData: any) => ({
        ...prevData,
        additional_filters: {
          ...prevData.additional_filters,
          [key]: {
            lte: String(filterValue[1]),
            gte: String(filterValue[0]),
          },
        },
      }));
      setFiltersWithLabel((prevData: any) => ({
        ...prevData,
        additional_filters: {
          ...prevData.additional_filters,
          [key]: filterValue,
        },
      }));
    } else {
      setReportFilter((prevData: any) => ({
        ...prevData,
        [keyName]: {
          lte: String(filterValue[1]),
          gte: String(filterValue[0]),
        },
      }));
      setFiltersWithLabel((prevData: any) => ({
        ...prevData,
        [keyName]: filterValue,
      }));
    }
  };

  const sendDataToParent = (data: any, labels: any) => {
    onData(data, labels);
    handleClose();
  };
  const resetData = () => {
    setReportFilter({
      additional_filters: {},
    });
    setFiltersWithLabel({
      additional_filters: {},
    });
  };
  const getValues = (filterItem: any) => {
    const isMulti = filterItem.is_multi_select;

    if (isMulti) {
      if (filterItem.value.startsWith("additional_fields")) {
        let key = filterItem.value.split(".")[1];
        if (!reportFilter["additional_filters"][key]) {
          return null;
        }
        let valuesArray = reportFilter["additional_filters"][key];
        return filterItem.enum
          .filter((s: { enum_value: string; display_value: string }) =>
            valuesArray.includes(s.enum_value)
          )
          .map((k: { enum_value: string; display_value: string }) => {
            return {
              label: k.display_value ?? "",
              value: k.enum_value ?? "",
            };
          });
      } else {
        if (!reportFilter[filterItem.value]) {
          return null;
        }
        let valuesArray = reportFilter[filterItem.value];
        return filterItem.enum
          .filter((s: { enum_value: string; display_value: string }) =>
            valuesArray.includes(s.enum_value)
          )
          .map((k: { enum_value: string; display_value: string }) => {
            return {
              label: k.display_value ?? "",
              value: k.enum_value ?? "",
            };
          });
      }
    } else {
      if (filterItem.value.startsWith("additional_fields")) {
        let key = filterItem.value.split(".")[1];
        if (!reportFilter["additional_filters"][key]) {
          return null;
        }
        let find = filterItem.enum.find(
          (s: { enum_value: string; display_value: string }) =>
            s.enum_value == reportFilter["additional_filters"][key]
        );
        if (find) {
          return {
            label: find.display_value ?? "",
            value: find.enum_value ?? "",
          };
        } else {
          return null;
        }
      } else {
        if (!reportFilter[filterItem.value]) {
          return null;
        }
        let find = filterItem.enum.find(
          (s: any) => s.enum_value == reportFilter[filterItem.value]
        );
        if (find) {
          return {
            label: find.display_value ?? "",
            value: find.enum_value ?? "",
          };
        } else {
          return null;
        }
      }
    }
  };
  const getSliderValue = (keyName: any) => {
    if (keyName.value.startsWith("additional_fields")) {
      let key = keyName.value.split(".")[1];
      if (!reportFilter["additional_filters"][key]) {
        return [0, 0];
      }

      return Object.values(reportFilter["additional_filters"][key]).reverse();
    } else {
      if (!reportFilter[keyName.value]) {
        return [0, 0];
      }
      return reportFilter[keyName.value];
    }
  };
  const handleDateRangeChange = (value: [Date, Date], keyName: string) => {
    if (value.length === 2 && value) {
      if (keyName.startsWith("additional_fields") || keyName.startsWith("additional_filters") ) {
        let key = keyName.split(".")[1];
        setReportFilter((prevData: any) => ({
          ...prevData,
          additional_filters: {
            ...prevData.additional_filters,
            [key]: dateRangeForInsuranceRenewal
              ? {
                  gte: value[0] ? moment(value[0]).format('YYYY-MM-DD') : null,
                  lte: value[1] ? moment(value[1]).format('YYYY-MM-DD') : null,
                }
              : {
                  startDate: value[0],
                  endDate: value[1],
                },
          },
        }));
        setFiltersWithLabel((prevData: any) => ({
          ...prevData,
          additional_filters: {
            ...prevData.additional_filters,
            [key]: dateRangeForInsuranceRenewal
              ? {
                  gte: value[0] ? moment(value[0]).format('YYYY-MM-DD') : null,
                  lte: value[1] ? moment(value[1]).format('YYYY-MM-DD') : null,
                }
              : {
                  startDate: value[0],
                  endDate: value[1],
                },
          },
        }));
      } else {
        setReportFilter((prevData: any) => ({
          ...prevData,
          [keyName]: dateRangeForInsuranceRenewal
              ? {
                  gte: value[0] ? moment(value[0]).format('YYYY-MM-DD') : null,
                  lte: value[1] ? moment(value[1]).format('YYYY-MM-DD') : null,
                }
              : {
            startDate: value[0],
            endDate: value[1],
          },
        }));
        setFiltersWithLabel((prevData: any) => ({
          ...prevData,
          [keyName]: value,
        }));
      }
    }
  };

  const handleClean = (keyName: string) => {
    if (keyName.startsWith("additional_fields")) {
      let key = keyName.split(".")[1];
      setReportFilter((prevData: any) => ({
        ...prevData,
        additional_filters: {
          ...prevData.additional_filters,
          [key]: {
            startDate: null,
            endDate: null,
          },
        },
      }));
      setFiltersWithLabel((prevData: any) => ({
        ...prevData,
        [key]: null,
      }));
    } else {
      setReportFilter((prevData: any) => ({
        ...prevData,
        [keyName]: {
          startDate: null,
          endDate: null,
        },
      }));
      setFiltersWithLabel((prevData: any) => ({
        ...prevData,
        [keyName]: null,
      }));
    }
  };
  filter.sort((a: any, b: any) => (a.index > b.index ? 1 : -1));

  const getNextMonthsRanges = () => {
    const ranges = [];
    for (let i = 1; i <= 3; i++) {
      const monthStart = moment(new Date()).add(i, 'months').startOf('month').toDate();
      const monthEnd = moment(new Date()).add(i, 'months').endOf('month').toDate();
      const monthLabel = moment(new Date()).add(i, 'months').format('MMMM');
      
      ranges.push({
        label: monthLabel,
        value: [monthStart, monthEnd] as DateRange,
      });
    }
    return ranges;
  };
  const predefinedRanges = [
    {
      label: 'Today',
      value: [new Date(), new Date()] as DateRange,
    },
    {
      label: 'Yesterday',
      value: [moment(new Date()).subtract(1, 'days').toDate(), moment(new Date()).subtract(1, 'days').toDate()] as DateRange,
    },
    {
      label: 'Last 7 Days',
      value: [moment(new Date()).subtract(6, 'days').toDate(), new Date()] as DateRange,
    },
    ...(dateRangeForInsuranceRenewal ? getNextMonthsRanges() : []),
  ]

  return (
    <PageWrapper>
      {/* @ts-ignore */}
      <Modal
        size="lg"
        as={Modal.Dialog}
        centered
        show={show} // Set show to true or false based on your logic
        onHide={handleClose}
      >
        {/* @ts-ignore */}
        <Modal.Header
          className="px-0 pt-4 d-flex justify-content-between"
          style={{ margin: "0rem 1.3rem 0rem 1.3rem" }}
        >
          {/* @ts-ignore */}
          <Modal.Title className="h6 font-med-500-20-24 font-accent">
            Filter
          </Modal.Title>
          <RiCloseLine
            style={{ width: 24, height: 24, cursor: "pointer" }}
            onClick={handleClose}
          />
        </Modal.Header>
        {/* @ts-ignore */}
        <Modal.Body>
          <FlexViewRow
            style={{
              alignItems: "center",
              justifyContent: "space-between",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "1rem  1rem",
              width: "100%",
            }}
          >
            {filter.length > 0 &&
              filter
                .sort((a: any, b: any) => (a.index > b.index ? 1 : -1))
                .map((filterItem: any) =>
                  filterItem.type === "number" ? (
                    <div>
                      <div className=" w-full">
                        <label className="slider-label-alert">
                          {filterItem.column_name}
                        </label>
                      </div>
                      <div className="mx-2">
                        <Slider
                          aria-label="Temperature"
                          value={getSliderValue(filterItem)}
                          valueLabelDisplay="auto"
                          step={1}
                          min={minValue}
                          max={maxValue}
                          style={{
                            color: "#125eaf",
                          }}
                          onChange={(e: any) => {
                            setSliderValue(e.target.value);
                            handleSliderFilerUpdate(
                              e.target.value,
                              filterItem.value
                            );
                          }}
                        />
                      </div>
                    </div>
                  ) : filterItem.type === "date" ? (
                    <div key={filterItem.column_name} className="mx-2">
                      <label className="font-bold-600-14-17 color-555459">
                        {filterItem.column_name} {dateRangeForInsuranceRenewal ? "For Insurance Renewal" : ""}
                      </label>
                      <DateRangePicker
                        style={{ width: "100%" }}
                        placeholder="Select Date Range"
                        onClean={() => handleClean(filterItem.value)}
                        cleanable={true}
                        placement={'bottomEnd'}
                        showHeader={true}
                        ranges={predefinedRanges}
                        value={
                          reportFilter?.last_seen
                            ? [
                                new Date(reportFilter.last_seen?.startDate),
                                new Date(reportFilter.last_seen?.endDate),
                              ]
                              : (dateRangeForInsuranceRenewal &&
                                reportFilter?.additional_filters?.due_date?.gte &&
                                reportFilter?.additional_filters?.due_date?.lte)
                                ? [
                                    new Date(reportFilter.additional_filters.due_date.gte),
                                    new Date(reportFilter.additional_filters.due_date.lte),
                                  ]
                                : null
                        }
                        onChange={(value: any) =>
                          handleDateRangeChange(value, filterItem.value)
                        }
                      
                      />
                    </div>
                  ) : (
                    <CustomDropDown
                      key={filterItem.column_name}
                      className="full-width"
                      title={filterItem.column_name}
                      titleClass="font-bold-600-14-17 color-555459"
                      isMulti={filterItem.is_multi_select}
                      containerStyle={{
                        zIndex: 1,
                      }}
                      options={
                        filterItem?.enum.length
                          ? getCustomOptions(filterItem.enum)
                          : [{ value: "", label: "" }]
                      }
                      value={getValues(filterItem)}
                      onChange={(option: any) => {
                        // console.log("opetionsdnconsonvfds", option);
                        if (filterItem.is_multi_select) {
                          let itemNames: any[] = [];
                          let itemValues: any[] = [];
                          option.forEach((item: any) => {
                            itemNames.push(item?.label);
                            itemValues.push(item?.value);
                          });

                          handleFilterUpdate(
                            itemNames.length ? itemNames : [],
                            itemValues.length ? itemValues : [],
                            filterItem.value,
                            filterItem.type
                          );
                        } else {
                          handleFilterUpdate(
                            option.value === "All" ? "" : option.label,
                            option.value === "All" ? "" : option.value,
                            filterItem.value,
                            filterItem.type
                          );
                        }
                      }}
                    />
                  )
                )}
          </FlexViewRow>
          <FlexViewRow
            style={{
              width: "97%",
              justifyContent: "center",
              marginTop: "2rem",
            }}
          >
            <StyledButton
              title="Clear All"
              className="outline button-clear "
              style={{ marginRight: "2.3rem" }}
              onClick={resetData}
            />
            <StyledButton
              title="Apply"
              className="button-padding"
              onClick={() => sendDataToParent(reportFilter, filtersWithLabel)}
            />
          </FlexViewRow>
        </Modal.Body>
      </Modal>
    </PageWrapper>
  );
}
