import { TableColumn } from "react-data-table-component";
import moment from "moment";
import { removePvtLtd } from "../../AssetAnalytics/utils";

export type ChallanType = {
  vehicleNumber?: string | null;
  vehicleMakeAndModel?: string | null;
  category?: string | null;
  city?: string | null;
  challan_amount?: number | null;
  payment_status?: string | null;
  offence_details?: string | null;
  challan_number?: number | null;
  chassis_number?: number | null;
  rc_number?: number | null;
};

// challan details listing with customer names
export const ChallanColumnsWithCustomer: TableColumn<ChallanType>[] = [
  {
    name: "Vehicle Id",
    selector: (row: any) => row?.vehicle_id ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle_id",
    cell: (row: any) => (
      <div className="w-100 p-2">{row?.vehicle_id ?? "--"}</div>
    ),
  },
  {
    name: "Registration No",
    selector: (row: any) => row?.vehicle?.reg_no ?? "--",
    sortable: false,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle_id",
  },
  {
    name: "Manufacturer",
    selector: (row: any) =>
      row?.vehicle?.vehicleModelDetails?.manufacturer_name ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle.vehicleModelDetails.manufacturer_name",
  },
  {
    name: "Category",
    selector: (row: any) =>
      row?.vehicle?.vehicleModelDetails?.vehicle_category ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle.vehicleModelDetails.vehicle_category",
  },
  {
    name: "City",
    selector: (row: any) => row?.vehicle?.city ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle.city",
  },
  {
    name: "Customer",
    selector: (row: any) => row?.vehicle?.customerDetails?.org_name,
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle.cust_id",
    cell: (row: any) => (
      <div className="w-100 p-2 capitalize-text">
        {removePvtLtd(row?.vehicle?.customerDetails?.org_name ?? "--")}
      </div>
    ),
  },
  {
    name: "Challan Number",
    selector: (row: any) => row?.challan_number ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "challan_number",
    cell: (row: any) => (
      <div className="w-100 p-2">{row?.challan_number ?? "--"}</div>
    ),
  },
  {
    name: "Offense Details",
    selector: (row: any) => row?.offense_details ?? "--",
    sortable: false,
    width: "200px",
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => (
      <div className="w-100 p-2 capitalize-text">
        {row?.offense_details ?? "--"}
      </div>
    ),
  },
  {
    name: "Challan Date",
    selector: (row: any) => row?.challan_date ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "challan_date",
    cell: (row: any) => (
      <div className="w-100 text-center p-2">
        {moment(row.challan_date).format("DD-MM-YYYY") ?? "--"}
      </div>
    ),
  },
  {
    name: "Amount",
    selector: (row: any) => row?.amount ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "amount",
  },
  {
    name: "Status",
    selector: (row: any) => row?.challan_status ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "challan_status",
  },
];

export const ChallanColumns: TableColumn<ChallanType>[] = [
  {
    name: "Vehicle Id",
    selector: (row: any) => row?.vehicle_id ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle_id",
    cell: (row: any) => (
      <div className="w-100 p-2">{row?.vehicle_id ?? "--"}</div>
    ),
  },
  {
    name: "Registration No",
    selector: (row: any) => row?.vehicle?.reg_no ?? "--",
    sortable: false,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle_id",
  },
  {
    name: "Manufacturer",
    selector: (row: any) =>
      row?.vehicle?.vehicleModelDetails?.manufacturer_name ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle.vehicleModelDetails.manufacturer_name",
  },
  {
    name: "Category",
    selector: (row: any) =>
      row?.vehicle?.vehicleModelDetails?.vehicle_category ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle.vehicleModelDetails.vehicle_category",
  },
  {
    name: "City",
    selector: (row: any) => row?.vehicle?.city ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "vehicle.city",
  },
  {
    name: "Challan Number",
    selector: (row: any) => row?.challan_number ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "challan_number",
    cell: (row: any) => (
      <div className="w-100 p-2">{row?.challan_number ?? "--"}</div>
    ),
  },
  {
    name: "Offense Details",
    selector: (row: any) => row?.offense_details ?? "--",
    sortable: false,
    width: "200px",
    compact: true,
    center: true,
    wrap: true,
    cell: (row: any) => (
      <div className="w-100 p-2 capitalize-text">
        {row?.offense_details ?? "--"}
      </div>
    ),
  },
  {
    name: "Challan Date",
    selector: (row: any) => row?.challan_date ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "challan_date",
    cell: (row: any) => (
      <div className="w-100 text-center p-2">
        {moment(row.challan_date).format("DD-MM-YYYY") ?? "--"}
      </div>
    ),
  },
  {
    name: "Amount",
    selector: (row: any) => row?.amount ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "amount",
  },
  {
    name: "Status",
    selector: (row: any) => row?.challan_status ?? "--",
    sortable: true,
    width: "auto",
    compact: true,
    center: true,
    wrap: true,
    sortField: "challan_status",
  },
];
