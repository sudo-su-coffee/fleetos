import React from "react";
import CircularProgress from '@mui/material/CircularProgress';
import "./CircularLoader.scss"
import { CSSProperties } from "react";

type Props={
    loaderbackStyle ?: CSSProperties;
}

export default function CircularLoader({loaderbackStyle}:Props){
    return(
        <div className='Loader-main' style={loaderbackStyle}>
            <div className="Loader-contain">
            <CircularProgress />
            </div>
        </div>
    );

}