import React, { useEffect, useState } from "react";
// libraries
import { IoMdClose } from "react-icons/io";
// utils
import { isEmpty } from "../../utils/common.functions";
// styles
import "./styles.css";

const TableFilterPills = (props: {
    filterObj: any,
    removeFilter: (key: any) => void,
}) => {
    const { filterObj, removeFilter } = props;

    //states
    const [showPills, setShowPills] = useState(false)

    // calls empty filter check every time there is a change in the filter object
    useEffect(() => {
        if(checkIfEmptyFilters()) {
            setShowPills(false);
        } else {
            setShowPills(true);
        }
    }, [filterObj]);

    // check if all filter properties are empty to remove the pills container
    const checkIfEmptyFilters = () => {
        let isEmptyFilters = false;
        for(let key in filterObj) {
            if(isEmpty(filterObj[key])) {
                isEmptyFilters = true;
            } else {
                isEmptyFilters = false;
                break;
            }
        }
        return isEmptyFilters;
    };

    const checkIfIds = (key: string) => {
        return key.includes("id");
    }

    // remove _ from key and replace with space
    const filterKey = (key: string) => {
        if(key === "search_query") {
            return "Search";
        } else {
            return key.replace("_", " ");
        }
    };

    // format the filter key
    const filterValue = (key: string, value: any) => {
        if(typeof value === "string" && value.includes("T") && value.includes(":")) {
            return value.split("T")[0];
        } else if(Array.isArray(value)) {
            if(key.includes("range")) {
                return value.join(" - ");
            } else {
                return value.join(", ");
            }
        } else{
            return value;
        }
    };
    
    return showPills
            ? (
                <div className="full-width d-flex justify-content-start align-content-center filter-pills-container">
                    {Object.entries(filterObj).map(([key, val]) => 
                        // if the value is empty or is an id or part of date range, the values will not be displayed
                        isEmpty(val) || checkIfIds(key) || key === "to_date"
                            ? null
                            : key === "from_date"
                            ? (
                                <div key="dateRange" className="filter-pills">
                                    Date Range:&nbsp;
                                    <span>
                                        {filterValue("date", filterObj["from_date"])}&nbsp;-&nbsp;{filterValue("date", filterObj["to_date"])}
                                    </span>&nbsp;&nbsp;
                                    <IoMdClose className="filter-close-btn" id="dateRange" onClick={(e) => removeFilter("dateRange")} />
                                </div>
                            )
                            :(
                                <div key={key} className="filter-pills">
                                    {filterKey(key)}: <span>{filterValue(key, val)}</span>&nbsp;&nbsp;
                                    <IoMdClose className="filter-close-btn" id={key} onClick={(e) => removeFilter(e.target.id)} />
                                </div>
                            )
                    )}
                </div>
            )
            : null
};

export default TableFilterPills;