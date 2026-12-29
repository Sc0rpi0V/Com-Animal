import React from "react";
import { Link } from "react-router-dom";
import './style/Choice.css';
import About from './src/icone-about.svg';
import Chat from './src/icone-chat.svg';
import Mobile from './src/icone-mobile.svg';
import Codes from './src/icone-codes.svg';
import { useTranslation } from "react-i18next";

const Choice = () => {

    const { t } = useTranslation();

    return (
        <section className="choice">
            <div className="card-choice">
                <img src={About} alt="About"></img>
                <Link to="/descriptionaboutme">{t('aboutMe')}</Link>
            </div>
            <div className="card-choice">
                <img src={Chat} alt="Chat"></img>
                <Link to="/contactme">{t('contactMe')}</Link>
            </div>
            <div className="card-choice">
                <img src={Codes} alt="Codes"></img>
                <Link to="/exercice">{t('seeMyExercices')}</Link>
            </div>
            <div className="card-choice">
                <img src={Mobile} alt="Calendar"></img>
                <Link to="/projectlist">{t('calendar')}</Link>
            </div>
        </section>
    );
};

export default Choice;