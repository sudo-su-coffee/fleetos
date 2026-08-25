import { axiosService } from "./axios";

export const getTrancheOption = async (): Promise<[]> => {
    try {
      const response = await axiosService.get("delivery-challan/tranche");
      const data = response?.data?.data;
      if (!data) {
        //! No need for action
        return []
      }
      const deviceData = data
        .map((item: { id: string; tranche_name: string }) => ({
          value: item.id,
          label: item.tranche_name,
        }))
        .sort((a: any, b: any) => {
          if (a.label < b.label) return -1;
          if (a.label > b.label) return 1;
          return 0;
        });
    //   setTrancheOptionData(deviceData);
      return deviceData
    } catch (error) {
        return []
    }
  };