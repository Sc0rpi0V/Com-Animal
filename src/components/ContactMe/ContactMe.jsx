import React, { useState } from "react";
import axios from "axios";
import "./style/ContactMe.css";
import { useTranslation } from "react-i18next";

const MAIL_API_URL = import.meta.env.VITE_MAIL_API_URL ?? "http://localhost:3001";
const EMPTY = { name: "", firstName: "", email: "", message: "" };

export const validateContact = ({ name, firstName, email, message }) => {
    const errors = {};
    if (!name.trim()) errors.name = "contactErrorName";
    if (!firstName.trim()) errors.firstName = "contactErrorFirstName";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "contactErrorEmail";
    if (message.trim().length < 10) errors.message = "contactErrorMessage";
    return errors;
};

const ContactMe = () => {
    const { t } = useTranslation();
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle"); // idle | sending | sent | error

    const update = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const found = validateContact(form);
        setErrors(found);
        if (Object.keys(found).length) return;

        setStatus("sending");
        try {
            await axios.post(`${MAIL_API_URL}/send-email`, {
                name: `${form.firstName.trim()} ${form.name.trim()}`,
                email: form.email.trim(),
                message: form.message.trim(),
            });
            setStatus("sent");
            setForm(EMPTY);
        } catch {
            setStatus("error");
        }
    };

    const field = (key) => ({
        name: key,
        value: form[key],
        onChange: update,
        "aria-invalid": Boolean(errors[key]),
        "aria-describedby": errors[key] ? `${key}-error` : undefined,
    });

    const error = (key) =>
        errors[key] && <p id={`${key}-error`} className="contact-error">{t(errors[key])}</p>;

    return (
        <section id="contact">
            <div className="back-contact">
                <h4>{t("contactMe")}</h4>
                <form className="contact" onSubmit={handleSubmit} noValidate>
                    <label htmlFor="nom">{t("name")}</label>
                    <input type="text" id="nom" autoComplete="family-name" placeholder={t("labelName")} {...field("name")} />
                    {error("name")}

                    <label htmlFor="prenom">{t("firstName")}</label>
                    <input type="text" id="prenom" autoComplete="given-name" placeholder={t("labelFirstName")} {...field("firstName")} />
                    {error("firstName")}

                    <label htmlFor="mail">{t("mail")}</label>
                    <input type="email" id="mail" autoComplete="email" placeholder={t("labelMail")} {...field("email")} />
                    {error("email")}

                    <label htmlFor="message">{t("labelMessage")}</label>
                    <textarea id="message" cols="30" rows="10" placeholder={t("labelMessage")} {...field("message")}></textarea>
                    {error("message")}

                    <button className="contact-btn" type="submit" disabled={status === "sending"}>
                        {status === "sending" ? t("contactSending") : t("sendMessage")}
                    </button>

                    {status === "sent" && <p className="contact-status contact-status--ok" role="status">{t("contactSent")}</p>}
                    {status === "error" && <p className="contact-status contact-status--error" role="alert">{t("contactFailed")}</p>}
                </form>
            </div>
        </section>
    );
};

export default ContactMe;
