import React from 'react';
import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={styles.about}>
      <h2>About Our Institution</h2>
      <p>
        Federal Teaching Hospital Katsina is a premier tertiary health institution committed to
        delivering compassionate patient care, advancing clinical research, and training the next
        generation of healthcare professionals.
      </p>
    </section>
  );
}

export default About;