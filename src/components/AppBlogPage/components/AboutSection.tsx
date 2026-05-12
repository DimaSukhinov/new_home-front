import React from 'react';
import styles from '../styles.module.css';

type AboutSectionPropsType = {
  description: string;
}

export const AboutSection = ({description}: AboutSectionPropsType) => {
  const paragraphs = description.split('<br/>');

  return (
    <div className={styles.aboutSectionWrapper}>
      <div className={styles.aboutSectionTitle}>О разделе</div>
      <div className={styles.aboutSectionDescription}>
        {paragraphs.map((paragraph, index) => (
          <p key={index}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  )
};
