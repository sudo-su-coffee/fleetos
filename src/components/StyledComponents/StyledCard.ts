import styled from "styled-components";



export const StyledCard = styled.div`
  background-color: white;
  border-radius: 0.5rem;
  padding: 1rem;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 1rem;
  width: fit-content;
`;

export const VerticalLine = styled.div`
  border: 1px solid #e9e9e9;
  width: 0px;
`;

export const Blurred = styled.div`
  background-color: white;
  border-radius: 0.5rem;
  padding: 1rem;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 1rem;
  width: fit-content;
  filter: blur(1.5px);
  pointer-events: none;
  user-select: none;
}
`;
