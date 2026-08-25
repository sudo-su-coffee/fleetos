import React, { useState, useEffect } from "react";
import SearchBar from "../../../../components/SearchBar/SearchBar";
import "./SearchBox.scss";

interface AutoCompleteInputProps {
  apiKey: string;
  onChange?: (predictions: any) => void;
}
function SearchBox(props: AutoCompleteInputProps) {
  const [predictions, setPredictions] = useState([]);
  const [address, setAddress]  =useState("");

  async function getLocationPredictions(value: string) {
    const data = await fetch(
      `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${value}&types=(cities)&language=pt_BR&key=${props.apiKey}`
    ).then((data) => data.json());
    setPredictions(data.predictions);
    console.log("box", predictions);
    // setList(predictions);
    // console.log("list",list);
    // let result = predictions.map(({description})=>description)
    // console.log("result",result)
  }

  useEffect(() => {
    props.onChange?.(predictions);
  }, [predictions, props]);

    console.log("address", address);
  return (
    <div>
      <div className="search">
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M15.0259 13.8474L18.5948 17.4163L17.4163 18.5948L13.8474 15.0259C12.5642 16.0525 10.9367 16.6667 9.16675 16.6667C5.02675 16.6667 1.66675 13.3067 1.66675 9.16669C1.66675 5.02669 5.02675 1.66669 9.16675 1.66669C13.3067 1.66669 16.6667 5.02669 16.6667 9.16669C16.6667 10.9367 16.0526 12.5641 15.0259 13.8474ZM13.354 13.229C14.373 12.1789 15.0001 10.7464 15.0001 9.16669C15.0001 5.94377 12.3897 3.33335 9.16675 3.33335C5.94383 3.33335 3.33341 5.94377 3.33341 9.16669C3.33341 12.3896 5.94383 15 9.16675 15C10.7464 15 12.1789 14.3729 13.2291 13.3539L13.354 13.229Z"
              fill="#BEBEBE"
            />
          </svg>
        </span>
        <input
          placeholder="Search for area, street name.."
          onChange={(e: any) => getLocationPredictions(e.target.value)}
        />
      </div>
      <div className="List">
        {predictions?.map((prediction: any) => (
          <div className="List-item" onClick={()=>setAddress(prediction.description)}>
            <div style={{ display: "flex", gap: "1rem" }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M10 19.7733L4.6967 14.47C1.76777 11.541 1.76777 6.79232 4.6967 3.86339C7.62563 0.934454 12.3743 0.934454 15.3033 3.86339C18.2323 6.79232 18.2323 11.541 15.3033 14.47L10 19.7733ZM14.1248 13.2914C16.4028 11.0134 16.4028 7.31995 14.1248 5.0419C11.8468 2.76384 8.15327 2.76384 5.87521 5.0419C3.59715 7.31995 3.59715 11.0134 5.87521 13.2914L10 17.4163L14.1248 13.2914ZM10 10.8334C9.0795 10.8334 8.33333 10.0872 8.33333 9.16669C8.33333 8.24621 9.0795 7.50002 10 7.50002C10.9205 7.50002 11.6667 8.24621 11.6667 9.16669C11.6667 10.0872 10.9205 10.8334 10 10.8334Z"
                  fill="#555459"
                />
              </svg>
              <div className="List-item-head">{prediction.description}</div>
            </div>
            <div className="List-item-bottom">{prediction.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchBox;
