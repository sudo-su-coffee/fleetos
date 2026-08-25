import { SingleValue } from "react-select";
import CustomDropDown from "../../../../../components/CustomDropDown/CustomDropDown"
import { trpc } from "../../../../../utils/trpc";
import { resolveServiceVendor, resolvevehicleStatus } from "../../../../../utils/common.functions";
import { useEffect, useReducer, useState } from "react";

type Props = {
  row?: any
  defaultValue?: any
  option?: any
  column: string
  title?: string
  isDisabled?: boolean,
}


const RowDropDown = ({ row, option, column, title, defaultValue, isDisabled, ...props }: Props) => {
  const singleVal = trpc.ecosystem.servicerequestSingleValueChange.useMutation();


  const getOptions = () => {
    const garagesList = trpc.ecosystem.fetchServiceGarageByPincode.useQuery({});
    const garages: any = [];
    const data: any = garagesList?.data?.data;
    data?.map((garage: any) => {
      // console.log('garage deatils', garage);
      garages.push({
        value: garage?.servicegarageId + "",
        label: garage?.center_name
      });
    });
    return garages;
  }

  // const [dropdownValue, setdropdownValue] = useState(defaultValue);
  // const [rerender, setRerender] = useState(false);

  //row vehicle status set to option
  const handleRowDropDownChange = (event: SingleValue<{
    label: string;
    value: string;
  }>, requestID: number, column: string) => {

    if (window.confirm("Are you sure you want to confirm this change on the database?") == true) {

      console.log(requestID + column)
      singleVal.mutate({
        value: event?.value!,
        requestId: requestID,
        columnName: column
      }, {
        onSuccess: (data) => {
          console.log("onSuccess signup1", data);
          switch(column){
            case "serviceVendor":
              row.serviceGarage.center_name = event?.label; //include label, not value
              break;
            case "vehicleStatus":
              row.vehicleStatus = event?.value;
              break;
          }

        },
        onError: (error) => {
          console.log("onError signup1", error);
        },
        onSettled: () => {
          // window.location.reload();
        },
      },)
    } else {
      //cancel change
      throw new Error("This error was thrown to prevent Drop-Down from changing its value.", {

      })
    }

  }

  defaultValue = {
    label: resolvevehicleStatus(row?.vehicleStatus),
    value: row?.vehicleStatus
  }

  switch (column) {
    case "serviceVendor":
      defaultValue = {
        label: `${resolveServiceVendor(row?.serviceGarage?.center_name) ?? "Not Available"}`,
        value: `${row?.serviceGarage?.center_name ?? ""}`,
      }
      break;
    case "vehicleStatus":
      defaultValue = {
        label: resolvevehicleStatus(row?.vehicleStatus),
        value: row?.vehicleStatus
      }
      break;
  }



  return (
    <CustomDropDown
      className="full-width"
      isDisabled={isDisabled}
      titleClass="font-bold-600-14-17 color-555459"
      title={title ?? ""}
      type="select"
      value={defaultValue}
      containerStyle={{
        zIndex: 0,
      }}
      onChange={event => handleRowDropDownChange(event, row.requestID, column)}
      options={option ? option : getOptions()}
      {...props}
    />

  )
}

export default RowDropDown