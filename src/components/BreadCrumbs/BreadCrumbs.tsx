import React, { useEffect, useState } from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import "./BreadCrumbs.scss";
import { useLocation, Link as RouterLink, useNavigate } from "react-router-dom";
import { TRANSLATE } from "../../data/constants";
import { RiArrowRightSLine } from "react-icons/ri";
type Props = {
  idTitle?: string;
};

const BreadCrumbs = ({ idTitle }: Props) => {
  let location = useLocation().pathname.replace("/v1/", "");

  let navigate = useNavigate();

  const [dataArray, setDataArray] = useState<string[]>([]);
  useEffect(() => {
    location && setDataArray(location.split("/"));
    return () => {
      setDataArray([]);
    };
  }, [location]);

  const handleRoute = (e: React.MouseEvent, item: string) => {
    e.preventDefault();
    navigate("/v1/" + item);
  };
  const handleAuditClick = () => {
    // Handle the click event for the "Audit" breadcrumb item.
    navigate("/v1/audit");
  };
  const handleAddFleetClick = () => {
    // Handle the click event for the "Audit" breadcrumb item.
    navigate("/v1/addFleet");
  };
  return (
    <div>
      {location.includes("PastCycle") ? (
        <Breadcrumbs
          separator={<RiArrowRightSLine height={16} width={16} />}
          aria-label="breadcrumb"
          className="breadCrumb"
        >
          <Typography
            className="breadCrumb-normal text-decoration-none"
            onClick={handleAuditClick}
            style={{ cursor: "pointer" }}
          >
            Audit
          </Typography>
          <Typography className="breadCrumb breadCrumb-activeitem">
            PastCycle
            <RiArrowRightSLine height={16} width={16} />
          </Typography>
        </Breadcrumbs>
      ) : location.includes("CurrentCycle") ? (
        <Breadcrumbs
          separator={<RiArrowRightSLine height={16} width={16} />}
          aria-label="breadcrumb"
          className="breadCrumb"
        >
          <Typography
            className="breadCrumb-normal text-decoration-none"
            onClick={handleAuditClick}
            style={{ cursor: "pointer" }}
          >
            Audit
          </Typography>
          <Typography className="breadCrumb breadCrumb-activeitem">
            CurrentCycle
            <RiArrowRightSLine height={16} width={16} />
          </Typography>
        </Breadcrumbs>
      ) : location.includes("edit") ? (
        <Breadcrumbs
          separator={<RiArrowRightSLine height={16} width={16} />}
          aria-label="breadcrumb"
          className="breadCrumb"
        >
          <Typography
            className="breadCrumb-normal text-decoration-none"
            onClick={handleAddFleetClick}
            style={{ cursor: "pointer" }}
          >
            Add Fleet
          </Typography>
          <Typography className="breadCrumb breadCrumb-activeitem">
            {idTitle && idTitle !== "--" ? idTitle : dataArray[dataArray.length - 1]}
            <RiArrowRightSLine height={16} width={16} />
          </Typography>
        </Breadcrumbs>
      ) : (
        <Breadcrumbs
          separator={<RiArrowRightSLine height={16} width={16} />}
          aria-label="breadcrumb"
          className="breadCrumb"
        >
          {dataArray.map((eachItem, index) =>
            index === dataArray.length - 1
              ? (TRANSLATE[eachItem] ?? eachItem).length > 0 && (
                  <Typography key={index} className="breadCrumb breadCrumb-activeitem">
                    {idTitle && idTitle !== "--"
                      ? idTitle
                      : TRANSLATE[eachItem]
                        ? TRANSLATE[eachItem]
                        : eachItem}
                    <RiArrowRightSLine height={16} width={16} />
                  </Typography>
                )
              : (TRANSLATE[eachItem] ?? eachItem).length > 0 && (
                  <Link
                    key={index}
                    className="breadCrumb-normal breadCrumb text-decoration-none"
                    component={RouterLink}
                    onClick={(e) => handleRoute(e, eachItem)}
                    color="inherit"
                    to={"/v1/" + eachItem}
                  >
                    <Typography className="breadCrumb-normal text-decoration-none">
                      {TRANSLATE[eachItem] ?? eachItem}
                    </Typography>
                  </Link>
                ),
          )}
        </Breadcrumbs>
      )}
    </div>
  );
};

export default BreadCrumbs;
