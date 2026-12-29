import React from "react";
import { Link } from "react-router-dom";
import './style/Header.css';
import { useTranslation } from "react-i18next";
import { useAuth } from "../../AuthContext";

const Header = () => {

  const { t } = useTranslation();
  const { user } = useAuth();

  return (
    <header id="home" className="header-home">
      <h1>{t('headerProject')}<span>{t('headerTogether')}</span></h1>
      <h2>Devröede Valentine</h2>
      <hr />
      <p>{t('headerAnimCom')}</p>
      <div className="home-btns">
        <Link to="/descriptionaboutcom" className="home-btn home-btn1" rel="noopener noreferrer">{t('aboutCom')}</Link>
        <Link to="/contactme" className="home-btn home-btn2" rel="noopener noreferrer">{t('contactMe')}</Link>
        {user ? (<Link to="/showecommerce" className="home-btn home-btn3" rel="noopener noreferrer">{t('training')}</Link>) : null}
      </div>
    </header>
  );
};

export default Header;
