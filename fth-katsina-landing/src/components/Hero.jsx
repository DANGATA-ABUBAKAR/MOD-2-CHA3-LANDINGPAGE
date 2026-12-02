import React from 'react';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <h1>Excellence in Healthcare, Research, and Medical Training</h1>
        <p>
          Providing specialized tertiary healthcare services to Katsina State and surrounding communities.
        </p>
        <a href="#services" className={styles.ctaButton}>Explore Our Services</a>
      </div>
    </section>
  );
}

export default Hero;