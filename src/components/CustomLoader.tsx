import { Spinner } from "@themesberg/react-bootstrap";
import React from "react";
import { FlexViewRow } from "./StyledComponents/FlexViewRow";

type Props = {};

const CustomLoader = (props: Props) => {
  return (
    <FlexViewRow className="loader-spinner">
      <Spinner animation="border" variant="default" />
    </FlexViewRow>
  );
};

export default CustomLoader;
