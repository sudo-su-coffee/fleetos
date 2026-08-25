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

const BreadCrumbsExtend = ({ idTitle }: Props) => {
  let location = useLocation().pathname.replace("/v1/", "");
  let navigate = useNavigate();

  const [dataArray, setDataArray] = useState<string[]>([]);
  useEffect(() => {
    location && setDataArray(location.split("/"));
    return () => {
      setDataArray([]);
    };
  }, [location]);

  const handleBreadcrumbClick = (index: number) => {
    // Handle the click event for breadcrumb items starting from the second word.
    const newPath = dataArray.slice(0, index + 1).join("/");
    navigate("/v1/" + newPath);
  };
  const handleRoute = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate("/v1/" + dataArray.slice(0, 2).join("/"));
  };

  return (
    <>
      {location.includes("edit") ? (
        <Breadcrumbs
          separator={<RiArrowRightSLine height={16} width={16} />}
          aria-label="breadcrumb"
          className="breadCrumb"
        >
          <Typography
            className="breadCrumb-normal text-decoration-none"
            onClick={(e: any) => handleRoute(e)}
            style={{ cursor: "pointer" }}
          >
            Fleet Request
          </Typography>
          <Typography className="breadCrumb breadCrumb-activeitem">
            {idTitle && idTitle !== "--" ? idTitle : dataArray[dataArray.length - 1]}
            <RiArrowRightSLine height={16} width={16} />
          </Typography>
        </Breadcrumbs>
      ) : (
        <Breadcrumbs
          maxItems={3}
          separator={<RiArrowRightSLine height={16} width={16} />}
          aria-label="breadcrumb"
          className="breadCrumb"
        >
          {dataArray.map((eachItem, index) =>
            index === dataArray.length - 1 ? (
              <Typography className="breadCrumb breadCrumb-activeitem text-decoration-none" key={index}>
                {idTitle && idTitle !== "--" ? idTitle : TRANSLATE[eachItem] ? TRANSLATE[eachItem] : eachItem}
                <RiArrowRightSLine height={16} width={16} />
              </Typography>
            ) : index === 0 ? null : (
              <Link
                className="breadCrumb-normal text-decoration-none cursor-pointer"
                component={RouterLink}
                onClick={(e: any) => handleRoute(e)}
                color="inherit"
                to={"/v1/" + dataArray.slice(0, index + 1).join("/")}
                key={index}
              >
                {TRANSLATE[eachItem] ?? eachItem}
              </Link>
            ),
          )}

          {/* Add a clickable breadcrumb item for the second word */}
          {/* {dataArray.length > 1 && (
        <Typography
          className="breadCrumb-normal"
          onClick={() => handleBreadcrumbClick(1)}
          style={{ cursor: "pointer" }}
        >
          {dataArray[1]}
        </Typography>
      )} */}
        </Breadcrumbs>
      )}
    </>
  );
};

export default BreadCrumbsExtend;
