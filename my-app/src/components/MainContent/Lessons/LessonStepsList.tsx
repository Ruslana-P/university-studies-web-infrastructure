import React from "react";
import {
  StepsList,
  StepCard,
  StepTitle,
  StepDescription,
  CommandBlock,
  StepImage,
} from "./styles";

export type LessonStep = {
  stepNumber: number;
  title: string;
  description: string;
  command?: string;
  image?: string;
  alt?: string;
};

interface LessonStepsListProps {
  steps: LessonStep[];
}

const LessonStepsList: React.FC<LessonStepsListProps> = ({ steps }) => {
  return (
    <StepsList>
      {steps.map((step) => (
        <StepCard key={step.stepNumber}>
          <StepTitle>
            Крок {step.stepNumber}. {step.title}
          </StepTitle>
          <StepDescription>{step.description}</StepDescription>

          {step.command && (
            <CommandBlock>
              <code>{step.command}</code>
            </CommandBlock>
          )}

          {step.image && (
            <StepImage src={step.image} alt={step.alt || step.title} />
          )}
        </StepCard>
      ))}
    </StepsList>
  );
};

export default LessonStepsList;
