import React, { CSSProperties, FC, useRef, useState } from "react";
import { v4 as uuid } from "uuid";
import { RiAddCircleLine, RiCloseLine } from "react-icons/ri";
// import './FileUploader.scss';

interface Props {
  title?: string;
  labelTitle?: string;
  id?: string;
  subTitle?: string;
  iconStyle?: CSSProperties;
  className?: string;
  selectedFiles?: File[];
  fileType?: string;
  required?: any;
  multiple?: boolean;
  onFileSelect?: (files: File[]) => void;
  value?: any;
}

const FileUploader: FC<Props> = ({
  title,
  labelTitle,
  selectedFiles = [],
  id = uuid(),
  subTitle,
  required,
  iconStyle,
  className,
  value,
  multiple = true,
  onFileSelect,
  fileType = "image/*",
}) => {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      onFileSelect && onFileSelect(Array.from(e.dataTransfer.files));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files.length) {
      onFileSelect && onFileSelect(Array.from(e.target.files));
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };
  const handleFileRemove = (index: number) => {
    return () => {
      setDragActive(false); // Resetting drag state if necessary
      const updatedFiles = [...value];
      updatedFiles.splice(index, 1);
      onFileSelect && onFileSelect(updatedFiles); // If you want to inform the parent component
    };
  };
  return (
    <div className="d-flex flex-column gap-2 full-width">
      {labelTitle ? (
        <div className="labelDiv">
          <p className={`font-reg-400-12-15 labelTitle `}  style={{color:"#555459"}}>
            {labelTitle} <label className="required">{required && "*"}</label>
          </p>
        </div>
      ) : null}
      <form
        id={`form-file-upload_form_${id}`}
        className={`form-file-upload d-flex gap-2 ${className || ""}`}
        onDragEnter={handleDrag}
        onSubmit={(e) => e.preventDefault()}
      >
        {selectedFiles.length > 0 && (
          <div className="image-thumbnails d-flex gap-2">
            {selectedFiles.map((file, index) => (
              <div className="w-100   cursor-pointer  position-relative">
                <div className="rounded-circle  shadow position-absolute py-1 px-2 new-cross-top">
                  <RiCloseLine
                    style={{
                      width: 16,
                      height: 16,
                      cursor: "pointer",
                      color: "red",
                    }}
                    onClick={handleFileRemove(index)}
                  />
                </div>
                <img
                  key={index}
                  src={
                    typeof file === "string"
                      ? file
                      : URL.createObjectURL(file as unknown as Blob)
                  }
                  alt={`file-${index}`}
                  className="rounded"
                  height="130px"
                />
              </div>
            ))}
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          className="form-file-upload_input"
          id={`form-file-upload_input_${id}`}
          multiple={multiple}
          onChange={handleChange}
          accept={fileType}
        />

        <label
          htmlFor={`form-file-upload_input_${id}`}
          className={dragActive ? "drag-active" : ""}
        >
          <div
            className="d-flex flex-column justify-content-center align-items-center px-2 rounded"
            
          >
            <RiAddCircleLine style={iconStyle} />
            {title && <p className="textfiledrop text-center">{title}</p>}
            {subTitle && <p className="textfiledrop">{subTitle}</p>}
          </div>

          <button type="button" onClick={onButtonClick} 
                style={{border:"none", background:"transparent"}}></button>
        </label>

        {dragActive && (
          <div
            className={`drag-file-element_${id}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          ></div>
        )}
      </form>
    </div>
  );
};

export default FileUploader;
