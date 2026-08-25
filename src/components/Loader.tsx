import React from "react";

const LoaderScreen: React.FC = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-transparent">
      <div className="spinner-grow text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 text-muted">Loading, please wait...</p>
    </div>
  );
};

export default LoaderScreen;
