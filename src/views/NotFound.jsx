import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./style/Settings.css";

const NotFound = () => {
    const { t } = useTranslation();

    return (
        <main className="not-found" style={{ textAlign: "center", padding: "4rem 1rem" }}>
            <h1>{t("notFoundTitle")}</h1>
            <p>{t("notFoundText")}</p>
            <Link to="/">{t("notFoundBack")}</Link>
        </main>
    );
};

export default NotFound;
