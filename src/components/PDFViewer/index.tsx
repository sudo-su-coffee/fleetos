import React, { useState } from "react";
import { Document, Page } from 'react-pdf';
import { CircularProgress } from "@mui/material";
import { FaChevronCircleLeft } from "react-icons/fa";
import { FaChevronCircleRight } from "react-icons/fa";
import "./PDFViewer.scss";

const PDFViewer = (props: {
  pdfURL: string,
  loading: boolean,
  emptyMsg?: string,
}) => {
  // props
  const { pdfURL, loading, emptyMsg } = props;
  // states
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState<number>(1);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  return (
    <div className={`custom-pdf-viewer ${!loading && !pdfURL ? "no-data" : ""}`}>
      {loading && !pdfURL
        ? (
          <div className="loader-section d-flex justify-content-center align-items-center w-100">
                  <CircularProgress size={50} />
                </div>
        )
        : !loading && !pdfURL
        ? (
          <div className="no-data-section d-flex justify-content-center align-items-center w-100">
            {emptyMsg || "No data found"}
          </div>
        )
        :(
          <div>
            <Document file={pdfURL} onLoadSuccess={onDocumentLoadSuccess}>
              <Page pageNumber={pageNumber} renderTextLayer={false} renderAnnotationLayer={false} />
            </Document>
            {/* pdf viewer controllers: left and right arrow */}
            {pageNumber !== 1
              ? <FaChevronCircleLeft className="custom-pdf-chevron-left" onClick={() => setPageNumber(pageNumber - 1)} />
              : null
            }
            {pageNumber !== numPages
              ? <FaChevronCircleRight className="custom-pdf-chevron-right" onClick={() => setPageNumber(pageNumber + 1)} />
              : null
            }
            <p className="mt-3">
              Page {pageNumber} of {numPages}
            </p>
          </div>
        )
      }
    </div>
  )
};

export default PDFViewer;