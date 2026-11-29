import styled from "styled-components";

// Define a styled button component
export const StyledButton = styled.button<{ $isActive?: boolean }>`
  background-color: ${(props) => (props.$isActive ? "#646cff" : "#f0f0f0")};
  color: ${(props) => (props.$isActive ? "white" : "#333")};
  padding: 8px 16px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 6px;
  cursor: pointer;
  margin-right: 8px;

  &:hover {
    background-color: ${(props) => (props.$isActive ? "#535bf2" : "#e0e0e0")};
  }
`;

export const Cnt = styled.div`
  display: flex;
  flex-wrap: wrap;
`;
