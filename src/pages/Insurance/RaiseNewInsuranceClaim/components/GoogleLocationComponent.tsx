import styled from "styled-components";
import GoogleMapReact from "google-map-react";
import { useCallback, useEffect, useState, useRef, FC } from "react";
import { HiLocationMarker } from "react-icons/hi";
import Geocode from "react-geocode";
import SearchBar from "../../../../components/SearchBar/SearchBar";
import { RiCloseLine } from "react-icons/ri";
// import Autocomplete, { usePlacesWidget } from "react-google-autocomplete";
import TextField from "@mui/material/TextField";
// import Form from "react-bootstrap/Form";
import SearchBox from "./SearchBox";
import "./Location.scss";

if (!import.meta.env.VITE_GOOGLE_API_KEY)
  throw {
    message: "required REACT_APP_GOOGLE_API_KEY in your environment file",
  };
const GOOGLE_MAP_API_KEY: string = import.meta.env.VITE_GOOGLE_API_KEY;
Geocode.setApiKey(GOOGLE_MAP_API_KEY);
Geocode.setLanguage("en");

const Container = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: 10000000;
  background: rgba(0, 0, 0, 0.8);
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const InnerContainer = styled.div`
  background: #ffffff;
  border-radius: 10px;
  padding: 1rem;
  width: 600px;
  height: 570px;
  min-height: 500px;
  display: flex;
  flex-direction: column;
`;
const Header = styled.h1`
  font-family: Inter;
  font-size: 16px;
  font-weight: 500;
  line-height: 19px;
  letter-spacing: 0px;
  text-align: left;
  color: #005c8f;
`;
const SubHeading = styled.p`
  //styleName: Inter/Regular/14;
  font-family: Inter;
  font-size: 14px;
  font-weight: 400;
  line-height: 17px;
  letter-spacing: 0px;
  text-align: left;
  color: #555459;
  margin-bottom: 1rem;
`;

const MapContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  flex: 1;
  border-radius: 10px;
`;

const SubmitButton = styled.button`
  background: #828282;
  border: none;
  padding: 0.8rem;
  border-radius: 4px;
  font-weight: 600;
  font-size: 14px;
  font-family: Inter;
  color: #ffffff;
  width: auto;
  margin: 10px auto;
  margin-top: 1rem;
`;

function getCurrentLocation(): Promise<GeolocationPosition> {
  return new Promise((res, rej) => {
    navigator.geolocation.getCurrentPosition(res, rej);
  });
}

const MarkerContainer = styled.div`
  position: absolute;
  cursor: pointer;
  transform: translate(-50%, -50%);
`;

function Marker(props: any) {
  return (
    <MarkerContainer>
      <HiLocationMarker size={40} />
    </MarkerContainer>
  );
}

const LocationInfo = styled.div`
  background: white;
  padding: 1rem;
  border-radius: 0.2rem;
  box-shadow: 2px 2px 10px 2px rgba(0, 0, 0, 0.2);
  margin-top: 1rem;
`;

interface GoogleLocationComponentProps {
  onSubmit?: (coords: { lat: number; lng: number }, readableCode: any) => void;
  lat: number;
  lng: number;
  onData: (openMap: boolean) => void;
}

export function GoogleLocationComponent(props: GoogleLocationComponentProps) {
  const autocompleteApiKey = import.meta.env.VITE_GOOGLE_AUTOCOMPLETE_API_KEY;
  const [openMap, setOpenMap] = useState(false);
  const sendDataToParent = (openMap: boolean) => {
    setOpenMap(false);
    props?.onData(openMap);
    console.log("two", openMap);
  };
  console.log("one", openMap);

  const [list, setList] = useState([]);
  console.log("list", list);

  const [coords, setCoords] = useState({
    latitude: props.lat,
    longitude: props.lng,
  });
  const [preciseLocation, setPreciseLocation] = useState("");
  const [selectedCoords, setSelectedCoords] = useState<
    { lat: number; lng: number } | undefined
  >(undefined);

  const handleChange = useCallback(async function ({
    center,
  }: {
    center: { lat: number; lng: number };
  }) {
    const response = await Geocode.fromLatLng(
      center.lat.toString(),
      center.lng.toString()
    );
    setPreciseLocation(response.plus_code.compound_code);
    setSelectedCoords(center);
  },
  []);

  const handleConfirm = useCallback(
    function () {
      if (selectedCoords) props?.onSubmit?.(selectedCoords!, preciseLocation);
    },
    [selectedCoords]
  );

  useEffect(() => {
    getCurrentLocation()
      .then((position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      })
      .catch((err) => {
        console.log("something went wrong", err);
      });
  }, []);

  return (
    <Container>
      <InnerContainer>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "1rem",
          }}
        >
          <div>
            <Header>Pin Vehicle Location</Header>
            <SubHeading>
              Drag the map and pin the exact location of your vehicle.
            </SubHeading>
          </div>
          <div>
            <RiCloseLine
              style={{
                width: 24,
                height: 24,
                cursor: "pointer",
                color: "#000000",
              }}
              // onClick ={()=>setOpenGoogleMap(false)}
              onClick={() => sendDataToParent(openMap)}
            />
          </div>
        </div>
        <div className="search-location">
          <SearchBox apiKey={autocompleteApiKey || ""} />
        </div>

        <MapContainer>
          <GoogleMapReact
            center={{
              lat: coords.latitude,
              lng: coords.longitude,
            }}
            zoom={11}
            onChange={handleChange}
            debounced={false}
            bootstrapURLKeys={{ key: GOOGLE_MAP_API_KEY }}
          >
            <Marker lat={coords.latitude} lng={coords.longitude} />
          </GoogleMapReact>
        </MapContainer>
        <LocationInfo style={{ fontSize: "14px" }}>
          <p>Location</p>
          <span>{preciseLocation}</span>
        </LocationInfo>
        <SubmitButton onClick={handleConfirm}>Confirm Location</SubmitButton>
      </InnerContainer>
    </Container>
  );
}
