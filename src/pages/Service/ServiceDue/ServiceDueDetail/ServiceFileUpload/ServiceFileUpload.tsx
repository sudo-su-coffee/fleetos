import { v4 as uuid } from "uuid";
import React, { CSSProperties } from "react";
import {  RiCloseLine } from "react-icons/ri";

import Image from "../../../../../assets/img/PDF-icon.svg";
import ServiceUpload from "../../../../../assets/img/ServiceUpload.svg";
import { StyledCard } from "../../../../../components/StyledComponents/StyledCard";

import "./ServiceFileUpload.scss";
type Props = {
  labelTitle?: string;
  required?: boolean;
  title?: string;
  id?: string;
  subTitle?: string;
  iconStyle?: CSSProperties;
  className?: string;
  selectedFile?: File | string;
  fileType?: string;
  multiple?: boolean;
  onFileSelect?: (files: File[]) => void;
  value?: string;
  url?: any;
};

const ServiceFileUpload = ({
  title,
  selectedFile = "",
  id = uuid(),
  subTitle,
  iconStyle,
  url,
  className,
  multiple = true,
  onFileSelect,
  value,
  fileType,
  required,
  labelTitle,
}: Props) => {
  // drag state
  const [dragActive, setDragActive] = React.useState(false);
  // ref
  const inputRef = React.useRef<any>(null);

  // handle drag events
  const handleDrag = function (e: any) {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // triggers when file is dropped
  const handleDrop = function (e: any) {
    console.log("handleDrop file uploader");
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      console.log("files array handleDrop", e.dataTransfer.files);
      // handleFiles(e.dataTransfer.files);

      onFileSelect && onFileSelect(e.dataTransfer.files);
    }
  };
  const [fileName, setFileName] = React.useState<string | undefined>(undefined);

  // triggers when file is selected with click
  const handleChange = function (e: React.ChangeEvent) {
    e.preventDefault();
    console.log("handle change file uploader");
    const target = e.target as HTMLInputElement;
    if (target.files && target.files.length) {
      // handleFiles(e.target.files);
      const uploadedFile = target.files[0];
      const uploadedFileName = uploadedFile.name;
      setFileName(uploadedFileName);
      console.log("files array change", target.files);
      onFileSelect && onFileSelect(Array.prototype.slice.call(target.files));
    }
  };

  // triggers the input when the button is clicked
  const onButtonClick = () => {
    inputRef.current && inputRef.current.click();
  };
  const handleFileRemove = () => {
    setFileName(undefined); // If you're using a state to store the file name
    setDragActive(false); // Resetting drag state if necessary
    onFileSelect && onFileSelect([]); // If you want to inform the parent component
  };
  return (
    <div className="full-width">
      {labelTitle ? (
        <div className="labelDiv">
          <p className={`font-reg-400-12-15 labelTitle `} style={{color:"#555459"}}>
            {labelTitle} <label className="required">{required && "*"}</label>
          </p>
        </div>
      ) : null}

      <form
        id={`form-file-upload_form_${id}`}
        className={`form-file-upload ${className}`}
        onDragEnter={handleDrag}
        onSubmit={(e) => e.preventDefault()}
      >
        {selectedFile !== "" ? (
          <StyledCard className="border w-100  mb-0 px-3 py-2 my-2 cursor-pointer rounded position-relative">
            <div className="rounded-circle  shadow position-absolute py-1 px-2 new-cross-top">
              <RiCloseLine
                style={{
                  width: 16,
                  height: 16,
                  cursor: "pointer",
                  color: "red",
                }}
                onClick={handleFileRemove}
              />
            </div>
            <a href={url}>
              <div className="d-flex w-100 justify-content-between align-items-center ">
                <div style={{ textAlign: "center" }} className="w-50 ">
                  <img src={Image} style={{ height: "35px" }} alt=""/>
                </div>

                <p
                  className="uploaded-file-name w-100 "
                  style={{ fontSize: "14px" }}
                >
                  {fileName ?? value}
                </p>
              </div>
            </a>
          </StyledCard>
        ) : (
          <>
            <input
              ref={inputRef}
              type="file"
              className={`form-file-upload_input`}
              id={`form-file-upload_input_${id}`}
              multiple={multiple}
              onChange={handleChange}
              accept={fileType ?? ""}
            />

            <label
              id="label-file-upload"
              htmlFor={`form-file-upload_input_${id}`}
              className={dragActive ? "drag-active" : ""}
            >
              {!selectedFile && (
                <>
                  <img src={ServiceUpload} style={iconStyle} alt=""/>
                  {title ? (
                    <p className="textfiledrop text-center">{title} </p>
                  ) : null}
                  {subTitle ? <p className="textfiledrop">{subTitle}</p> : null}
                </>
              )}

              {/* 
        <p className="textfiledrop">You can upload multiple files here.</p> */}
              <button
                className="upload-button"
                onClick={onButtonClick}
              ></button>
            </label>

            {dragActive && (
              <div
                id="drag-file-element"
                className={`drag-file-element_${id}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              ></div>
            )}
          </>
        )}
      </form>
    </div>
  );
};

export default ServiceFileUpload;
