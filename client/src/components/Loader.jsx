import React from "react";
import { CircularProgress } from "@mui/material";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
  width: 100%;
`;

const Loader = () => (
  <Wrapper>
    <CircularProgress />
  </Wrapper>
);

export default Loader;
