import React from 'react';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <p><strong>Federal Teaching Hospital Katsina</strong></p>
      <p>Murtala Muhammed Way, Jibia Bypass, Katsina, Katsina State</p>
      <p>&copy; {new Date().getFullYear()} Federal Teaching Hospital Katsina. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;