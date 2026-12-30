import React from 'react';
import "./style/Footer.css";
import { useTranslation } from "react-i18next";


const Footer = () => {

  const { t } = useTranslation();

  return (
    <footer>
      <div className="footer">
       <p className='text-footer'> Copyright &copy; {t('madeby')} Boury Valentin - {new Date().getFullYear()}. </p>
      </div>
    </footer>
  );
};

export default Footer;