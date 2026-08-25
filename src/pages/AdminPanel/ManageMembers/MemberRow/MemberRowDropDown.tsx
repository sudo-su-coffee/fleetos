import { SingleValue } from "react-select";
import CustomDropDown from "../../../../components/CustomDropDown/CustomDropDown";
import { trpc } from "../../../../utils/trpc";
import {
  resolveServiceVendor,
  resolvevehicleStatus,
} from "../../../../utils/common.functions";
import { useEffect, useReducer, useState } from "react";

type Props = {
  row?: any;
  defaultValue?: any;
  option?: any;
  column: string;
  title?: string;
  isDisabled?: boolean;
};

const MemberRowDropDown = ({
  row,
  option,
  column,
  title,
  defaultValue,
  isDisabled,
  ...props
}: Props) => {
  const singleVal = trpc.user.updateUser.useMutation();

  const roleList = trpc.role.getRoles.useQuery();

  const filteredRolesArray = roleList?.data?.filter((role: any) => role.role_name !== "Fleet Operator" && role.role_name !== "ClientRepresentative");

  const getOptions = () => {
    const roles: any = [];
    const data: any = filteredRolesArray;
    data?.map((role: any) => {
      // console.log('garage deatils', garage);
      roles.push({
        value: role.id,
        label: role.role_name,
      });
    });
    return roles;
  };
  useEffect(() => {
    roleList.refetch();
  },[]);

  // row vehicle status set to option
  const handleRowDropDownChange = (
    event: SingleValue<{
      label: string;
      value: number;
    }>,
    id: number,
    role:number,
    status: string,
    column: string
  ) => {


    if (
      window.confirm(
        "Are you sure you want to confirm this change on the database?"
      ) == true
    ) {
      singleVal.mutate(
        {
          id: id,
          current_role: role,
          status: status,
          role: event?.value!,
        },
        {
          onSuccess: (data: any) => {
            console.log("onSuccess signup1", data);
            roleList.refetch();
          },
          onError: (error: any) => {
            console.log("onError signup1", error);
            roleList.refetch();
          },
          onSettled: () => {
            // window.location.reload();
          },
        }
      );
    } else {
      //cancel change
      throw new Error(
        "This error was thrown to prevent Drop-Down from changing its value.",
        {}
      );
    }
  };

  function getRoleById(id : any) {
    const roleObj = roleList?.data?.find((role:any) => role.id === id);
    return roleObj ? roleObj.role_name : "Role not found";
  }

  defaultValue = {
    label: getRoleById(row?.role),
    value: row?.role_name,
  };

  const iid = row.admin_id ?? row.cust_id;

  return (
    <CustomDropDown
      className="full-width"
      // isDisabled={isDisabled}
      titleClass="font-bold-600-14-17 color-555459"
      title={title ?? ""}
      type="select"
      isDisabled={isDisabled}
      value={defaultValue}
      containerStyle={{
        zIndex: 0,
      }}
      onChange={(event) =>
        handleRowDropDownChange(event, iid,row.role, row.status, column)
      }
      options={getOptions()}
    />
  );
};

export default MemberRowDropDown;
