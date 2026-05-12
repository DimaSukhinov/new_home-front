import React from 'react';
import styles from '../../styles.module.css';
import {ProcessStep} from "@/data/servicesData";

type ProcessStepsPropsType = {
  steps: ProcessStep[] | undefined;
}

export const ProcessSteps = ({steps}: ProcessStepsPropsType) => {
  return steps && <div>
    <div className={styles.processStepsBlockTitle}>Как это работает</div>
    <div className={styles.processStepsWrapper}>
      {steps.map((step, index) => (
        <div key={index} className={styles.processStepsCard}>
          <div className={styles.processStepsCardLeft}>
            <div className={styles.stepTitle}>{step.title}</div>
            <div className={styles.stepDescription}>{step.description}</div>
          </div>
          <div className={styles.stepIndex}>{index + 1}</div>
        </div>
      ))}
    </div>
  </div>
};
