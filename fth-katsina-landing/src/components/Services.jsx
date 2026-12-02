import React from 'react';
import styles from './Services.module.css';

function Services() {
  const departments = [
    { title: 'Radiology & Medical Imaging', desc: 'Advanced CT scan, X-ray, and ultrasound diagnostic imaging.' },
    { title: 'Emergency & Trauma Care', desc: '24/7 rapid response medical and surgical emergency unit.' },
    { title: 'Cardiology & Internal Medicine', desc: 'Comprehensive heart care and chronic disease management.' },
    { title: 'Obstetrics & Gynaecology', desc: 'Specialized maternal, neonatal, and women’s health services.' }
  ];

  return (
    <section id="services" className={styles.services}>
      <h2>Clinical & Diagnostic Services</h2>
      <div className={styles.grid}>
        {departments.map((dept, index) => (
          <div key={index} className={styles.card}>
            <h3>{dept.title}</h3>
            <p>{dept.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;