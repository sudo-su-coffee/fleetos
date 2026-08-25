import { v4 as uuid } from 'uuid';
import React, { CSSProperties } from 'react';
import { RiAddCircleLine } from 'react-icons/ri';
import { MdClose } from 'react-icons/md';
import { useGATracking } from '../../hooks/useGATracking';
import './FileUploader.scss';
import { useEffect } from 'react';
type Props = {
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
  disable?: boolean;
  required?: boolean;
  clearFileUploader?: () => void;
  trackingName?: string;
  trackingContext?: string;
};

const FileUploader = ({
  title,
  selectedFile = '',
  id = uuid(),
  subTitle,
  iconStyle,
  className,
  disable,
  value = '',
  multiple = true,
  onFileSelect,
  fileType,
  required,
  clearFileUploader,
  trackingName,
  trackingContext,
}: Props) => {
  const { trackFileUpload, trackButtonClick } = useGATracking();
  // drag state
  const [dragActive, setDragActive] = React.useState(false);
  // ref
  const inputRef = React.useRef<any>(null);

  useEffect(() => {
    if (value === '') {
      inputRef.current && (inputRef.current.value = ''); // Clear the file input value
      // onFileSelect && onFileSelect(); // Clear selected files
    }
  }, [value, onFileSelect]);
  // handle drag events
  const handleDrag = function (e: any) {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  // triggers when file is dropped
  const handleDrop = function (e: any) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      // Track file uploads
      Array.from(e.dataTransfer.files).forEach((file: any) => {
        trackFileUpload(
          file.name,
          file.type,
          file.size,
          trackingContext || trackingName || 'file-uploader',
          { method: 'drag-drop', fileType }
        );
      });
      onFileSelect && onFileSelect(e.dataTransfer.files);
    }
  };

  // triggers when file is selected with click
  const handleChange = function (e: React.ChangeEvent) {
    e.preventDefault();
    const target = e.target as HTMLInputElement;
    if (target.files && target.files.length) {
      // Track file uploads
      Array.from(target.files).forEach((file: File) => {
        trackFileUpload(
          file.name,
          file.type,
          file.size,
          trackingContext || trackingName || 'file-uploader',
          { method: 'click', fileType }
        );
      });
      onFileSelect && onFileSelect(Array.prototype.slice.call(target.files));
    }
  };

  // triggers the input when the button is clicked
  const onButtonClick = () => {
    inputRef.current && inputRef.current.click();
  };

  return (
    <form
      id={`form-file-upload_form_${id} `}
      className={`form-file-upload ${className} ${disable && 'not-allowed'}`}
      onDragEnter={handleDrag}
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        ref={inputRef}
        type="file"
        disabled={disable}
        className={`form-file-upload_input ${disable && 'not-allowed'}`}
        id={`form-file-upload_input_${id}`}
        multiple={multiple}
        onChange={handleChange}
        accept={fileType ?? ''}
      />

      <label
        id="label-file-upload"
        htmlFor={`form-file-upload_input_${id}`}
        className={dragActive ? 'drag-active' : ''}
      >
        {selectedFile ? (
          <img
            src={
              typeof selectedFile === 'string'
                ? selectedFile
                : URL.createObjectURL(selectedFile as unknown as Blob)
            }
            alt=""
            height="130px"
          />
        ) : value !== '' ? (
          <div className="w-100 d-flex justify-content-between align-items-center py-3 px-4">
            <p className="uploaded-file-name fst-normal" style={{ fontSize: '14px' }}>
              {value}
            </p>
            <MdClose
              className="cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                trackButtonClick('clear-file-upload', {
                  context: trackingContext || trackingName || 'file-uploader',
                });
                onFileSelect && onFileSelect([]);
                clearFileUploader && clearFileUploader();
              }}
            />
          </div>
        ) : (
          <>
            <RiAddCircleLine style={iconStyle} />
            {title ? (
              <p className="textfiledrop text-center">
                {title}
                {required ? <span className="ms-1 text-danger">*</span> : null}
              </p>
            ) : null}
            {subTitle ? <p className="textfiledrop">{subTitle}</p> : null}
          </>
        )}
        {/* 
        <p className="textfiledrop">You can upload multiple files here.</p> */}
        <button className="upload-button" onClick={onButtonClick}></button>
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
    </form>
  );
};

export default FileUploader;
