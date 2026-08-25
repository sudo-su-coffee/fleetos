import NoVehicle from "../../../../assets/img/NoVehicle.svg";
import VehicleImg from "../../../../assets/img/VehicleImg.png";
import React from "react";
import { trpc } from "../../../../utils/trpc";
import { CircularProgress } from "@mui/material";
import './VehicleImage.scss';

const VehicleImage: React.FC<{ vehicle_id: string; driver: any; isDefaulter?: boolean }> = ({
  vehicle_id,
  driver,
  isDefaulter = false,
}) => {
  //@ts-ignore
  const vehicle = trpc.vehicle.GetVehicleImagesById.useQuery({
    vehicle_id: vehicle_id,
  });

  const getVehicleImageSrc = () => {
    // Use pastVehicleDetails if defaulter, otherwise use vehicle
    const vehicleData = isDefaulter ? driver?.pastVehicleDetails : driver?.vehicle;
    const manufacturerName = vehicleData?.vehicleModelDetails?.manufacturer_name;
    
    if (manufacturerName === "Grevol") {
      return VehicleImg;
    } else if (
      manufacturerName !== "Grevol" &&
      vehicle?.data?.front
    ) {
      return vehicle?.data?.front;
    } else if (isDefaulter && vehicleData?.vehicleModelDetails?.vehicle_images?.front) {
      // Try to use vehicle images from pastVehicleDetails if available
      return vehicleData.vehicleModelDetails.vehicle_images.front;
    } else {
      return NoVehicle;
    }
  };
  
  return (
    <div className="vehicle-image-container-wrapper">
      {vehicle.isLoading || vehicle.isPending ? (
        <div className="vehicle-image-loading">
          <CircularProgress size={32} />
        </div>
      ) : (
        <img
          className="vehicle-image-display"
          onError={(event) => {
            event.currentTarget.src = NoVehicle;
          }}
          src={getVehicleImageSrc()}
          alt="Vehicle"
        />
      )}
    </div>
  );
};

export default VehicleImage;
