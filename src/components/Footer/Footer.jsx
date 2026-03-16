import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>© 2024 УмныйДом. Все права защищены.</p>
        <p>Сделано с ❤️ для вашего комфорта</p>
      </div>
    </footer>
  );
};

export default Footer;