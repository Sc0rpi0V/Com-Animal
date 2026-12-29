import React from "react";
import { Link } from "react-router-dom";
import './style/Description.css';
import CoverOrehus from "./src/img-cat.jpeg";
import WorkHard from "./src/cover-jeveuxdeshits.jpg";
import { useTranslation } from "react-i18next";

const Description = () => {

  const { t } = useTranslation();

    return (
        <section className="onfirst">
            <div className="onfirst-line"></div>
                <h4>{t('description')}</h4>
                <div className="onfirst-descriptions">
                    <article>
                        <Link to="/descriptionaboutme"><img src={CoverOrehus} alt="cover orehus"></img></Link>
                        <h5>{t('whoami')}</h5>
                        <p>{t('descriptionFirst')}</p>
                        <Link className="see-more" to="/descriptionaboutme">{t('seeMore')}</Link>
                    </article>
                    <article>
                        <Link to="/viewwork"><img src={WorkHard} alt="cover hard work"></img></Link>
                        <h5>{t('whatido')}</h5>
                        <p>{t('descriptionSecond')}</p>
                        <Link className="see-more" to="/viewwork">{t('seeMore')}</Link>
                    </article>
                </div>
            <div className="onfirst-line"></div>
        </section> 
    );
};

export default Description;