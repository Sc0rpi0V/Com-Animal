import React from "react";
import { Link } from "react-router-dom";
import './style/Preparation.css';
import { useTranslation } from "react-i18next";

const Preparation = () => {

    const { t } = useTranslation();

    return (
        <>
            <section className="preparation">
                <h1>{t('titlePreparation')}</h1>
                <hr />
                <div className="info-explication">
                    <h2>{t('subtitlePreparation')}</h2>
                    <p>{t('firstpPreparation')}</p>
                    <p>{t('secondpPreparation')}</p>
                </div>

                <div className="button-list">
                    <Link to="/anchoring" className="home-btn home-btn1">{t('btn1Preparation')}</Link>
                    <Link to="/openhearth" className="home-btn home-btn2">{t('btn2Preparation')}</Link>
                    <Link to="/relaxation" className="home-btn home-btn3">{t('btn3Preparation')}</Link>
                    <Link to="/spiritconnexion" className="home-btn home-btn4">{t('btn4Preparation')}</Link>
                    <Link to="/sensoryexchange" className="home-btn home-btn5">{t('btn5Preparation')}</Link>
                </div>
            </section>
        </>
    );
}

export default Preparation;