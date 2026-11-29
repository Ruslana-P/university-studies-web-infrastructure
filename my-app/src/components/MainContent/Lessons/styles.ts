import styled from "styled-components";

export const LessonContainer = styled.div`
  flex: 1;
  min-width: 0;
  width: 100%;
  padding: 24px 32px;
  box-sizing: border-box;
  text-align: justify;
  line-height: 1.6;
`;

export const LessonTitle = styled.h1`
  text-align: left;
  margin-top: 0;
  font-size: 40px;
`;

export const LessonIntro = styled.p`
  margin-bottom: 16px;
`;

export const StepsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-top: 24px;
  min-width: 0;
`;

export const StepCard = styled.section`
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 24px;
  background-color: #fafafa;
`;

export const StepTitle = styled.h2`
  text-align: left;
  margin-top: 0;
`;

export const StepDescription = styled.p`
  margin-bottom: 12px;
`;

export const CommandBlock = styled.pre`
  background-color: #1e1e1e;
  color: #d4d4d4;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
  max-width: 100%;
  box-sizing: border-box;
  font-size: 14px;
  text-align: left;
  margin: 12px 0;
`;

export const StepImage = styled.img`
  display: block;
  width: 100%;
  max-width: 100%;
  height: auto;
  border-radius: 6px;
  margin-top: 12px;
  border: 1px solid #ccc;
`;
