import moment from "moment";

export const getTemplateOfAlert = (message: string) => {

    switch (message) {
        case "Deep Discharge":
            return (data: any) => {
                const res: any[] = data.map((item: any) => {
                    return {
                      "VIN": `${item.vehicle_id !== null && item.vehicle_id !== undefined
                        ? item.vehicle_id
                        : "--"
                        }`,
                      "Registration No.": item?.vehicle?.reg_no ?? '--',
                      "Make & Model": item?.vehicle?.vehicleModelDetails?.model_name ?? '--',
                      "Customer": item?.vehicle?.customerDetails?.org_name ?? '--',
                      "Request Id": item?.vehicle?.fleetRequestDetails?.request_id ?? '--',
                      "City": item?.vehicle?.city ?? '--',
                      "Tranche": item?.vehicle?.fleetRequestDetails?.tranche ?? '--',
                      "Lender": item?.vehicle?.fleetRequestDetails?.fleetRequestsLenderConvenants?.lender_name ?? "--",
                      "Lease Seen": item?.vehicle?.calculatedDashboard?.lastSeenAt !== null
                        ? moment(item?.vehicle?.calculatedDashboard?.lastSeenAt).format("YYYY-MM-DD")
                        : "--",
                      "Idle Days": item?.idle_days   ?? "--",
                      "Alert Status": item?.status ?? "--", 
                      "Min. Cell Voltage": item?.additional_fields?.min_cell_voltage ?? "--", 
                    };
                  });
                  return res;
        }
        case "Low Utilization":
            return (data: any) => {
                const res: any[] = data.map((item: any) => {
                    return {
                        "VIN": item?.vehicle_id ?? '--',
                        "Registration No.": item?.vehicle?.reg_no ?? '--',
                        "Make & Model": item?.vehicle?.vehicleModelDetails?.model_name ?? '--',
                        "Customer": item?.vehicle?.customerDetails?.org_name ?? '--',
                        "Request Id": item?.vehicle?.fleetRequestDetails?.request_id ?? '--',
                        "City": item?.vehicle?.city ?? '--',
                        "Tranche": item?.vehicle?.fleetRequestDetails?.tranche ?? '--',
                        "Odometer": item?.additional_fields?.current_odometer ?? "--",
                        "Last Month Usage (Km)": item?.additional_fields?.last_month_usage_km ?? "--",
                        "Avg. Daily Usage (Km)": item?.additional_fields?.average_daily_usage_km ?? "--", 
                        "Vehicle Category": item?.vehicle.vehicleModelDetails.vehicle_category ?? "--", 
                        "Alert Status": item?.status ?? "--",
                      };                       
                  });
                  return res;
        }
        case "Insurance Renewals":
          return (data: any) => {
            const res: any[] = data.map((item: any) => {
              return {
                VIN: item?.vehicle_id ?? "--",
                "Registration No.": item?.vehicle?.reg_no ?? "--",
                "Make & Model":
                  item?.vehicle?.vehicleModelDetails?.model_name ?? "--",
                Customer: item?.vehicle?.customerDetails?.org_name ?? "--",
                City: item?.vehicle?.city ?? "--",
                Tranche: item?.vehicle?.fleetRequestDetails?.tranche ?? "--",
                "Fleet Request Id":
                  item?.vehicle?.fleetRequestDetails?.request_id ?? "--",
                "Insurance Provider":
                  item?.additional_fields?.insurance_provider?.insurer ?? "--",
                "Due Date":
                  item?.additional_fields?.due_date !== null
                    ? moment(item?.additional_fields?.due_date).format(
                        "YYYY-MM-DD"
                      )
                    : "--",
                // "Time Due": item?.additional_fields?.time_due ?? "--",
                "Policy Number": item?.additional_fields?.policy_number ?? "--",
              };
            });
            return res;
          }
          case "RC Document Expiry":
            return (data: any) => {
              const res: any[] = data.map((item: any) => {
                return {
                  "VIN": item?.vehicle_id ?? '--',
                  "Registration No.": item?.vehicle?.reg_no ?? '--',
                  "Make & Model": item?.vehicle?.vehicleModelDetails?.model_name ?? '--',
                  "Customer": item?.vehicle?.customerDetails?.org_name ?? '--',
                  "City": item?.vehicle?.city ?? '--',
                  "Tranche": item?.vehicle?.fleetRequestDetails?.tranche ?? '--',
                  "Fleet Request Id":item?.vehicle?.fleetRequestDetails?.request_id ?? "--",
                  // "Regn No.(Document No.)": item?.additional_fields?.document_no ?? "--",
                  "Date of Expiry":item?.date_value ?? '--',
                  "Time Due": item?.time_due ?? "--",
                }
              });
              return res;
            }
        case "Vehicles Offline": 
            return (data: any) => {
                const res: any[] = data.map((item: any) => {
                    return {
                        "VIN": item?.vehicle_id ?? '--',
                        "Registration No.": item?.vehicle?.reg_no ?? '--',
                        "Make & Model": item?.vehicle?.vehicleModelDetails?.model_name ?? '--',
                        "Customer": item?.vehicle?.customerDetails?.org_name ?? '--',
                        "Category":item?.vehicle?.vehicleModelDetails?.vehicle_category ?? "--",
                        "City": item?.vehicle?.city ?? '--',
                        "Tranche": item?.vehicle?.fleetRequestDetails?.tranche ?? '--',
                        "Fleet Request Id":item?.vehicle?.fleetRequestDetails?.request_id ?? "--",
                        "Lender": item?.vehicle?.fleetRequestDetails?.fleetRequestsLenderConvenants?.lender_name ?? "--",
                        // "Offline Days": item?.offline_days ?? "--",
                        // "Last SOC": item?.additional_fields?.last_soc ?? "--",
                        "Status": item?.status ?? "--",

                      };
                  });
                  return res;
            }
        case "High Battery Temperature":
          return (data: any) => {
            const res: any[] = data.map((item: any) => {
                return {
                    "VIN": item?.vehicle_id ?? '--',
                    "Registration No.": item?.vehicle?.reg_no ?? '--',
                    "Make & Model": item?.vehicle?.vehicleModelDetails?.model_name ?? '--',
                    "Customer": item?.vehicle?.customerDetails?.org_name ?? '--',
                    "City": item?.vehicle?.city ?? '--',
                    "Tranche": item?.vehicle?.fleetRequestDetails?.tranche ?? '--',
                    "Fleet Req. Id": item?.vehicle?.fleetRequestDetails?.request_id ?? '--',
                    "Lender": item?.vehicle?.fleetRequestDetails?.fleetRequestsLenderConvenants?.lender_name ?? "--",
                    "Battery Temperature": item?.value ?? "--",
                  };
              });
              return res;
        }
        default:
            break;
    }
}