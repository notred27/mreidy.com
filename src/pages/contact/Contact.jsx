import { useState } from "react";
import Layout from '../../components/Layout.jsx';
import LazyImg from '../../components/LazyImg.jsx';
import './Contact.css';

import Icon from '../../components/Icon.jsx';

const REASONS = [
    "Job opportunity",
    "Research collaboration",
    "Project idea",
    "Just saying hi",
    "Other",
];

// Long enough that a slow connection still gets through
const SEND_TIMEOUT_MS = 20000;

function sendError(status) {
    if (status === 429) return "Too many messages just now. Wait a minute and try again";
    return "The form service couldn't send your message. Try again, or reach me on LinkedIn";
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(name, value) {
    if (name === "name" && !value.trim()) return "Enter your name";
    if (name === "email" && !EMAIL_PATTERN.test(value.trim())) return "Enter an email address like jane@example.com";
    if (name === "message" && !value.trim()) return "Write a message";
    return "";
}

function FieldError({ name, message }) {
    if (!message) return null;
    return <p className="field-error" id={`${name}-error`}>{message}</p>;
}

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", reason: "", message: "" });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [fieldErrors, setFieldErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
        // Clear a shown error as soon as the field becomes valid
        if (fieldErrors[name]) setFieldErrors((errs) => ({ ...errs, [name]: validate(name, value) }));
    };

    // Check on leaving a field, but don't flag one the visitor only tabbed through
    const handleBlur = (e) => {
        const { name, value } = e.target;
        if (value) setFieldErrors((errs) => ({ ...errs, [name]: validate(name, value) }));
    };

    const fieldProps = (name) => ({
        id: name,
        name,
        value: form[name],
        onChange: handleChange,
        onBlur: handleBlur,
        required: true,
        "aria-invalid": fieldErrors[name] ? true : undefined,
        "aria-describedby": fieldErrors[name] ? `${name}-error` : undefined,
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;

        const errors = Object.fromEntries(["name", "email", "message"].map((n) => [n, validate(n, form[n])]));
        setFieldErrors(errors);
        const firstInvalid = Object.keys(errors).find((n) => errors[n]);
        if (firstInvalid) {
            e.target.elements[firstInvalid].focus();
            return;
        }

        setLoading(true);
        setError("");

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);

        try {
            const res = await fetch("https://formspree.io/f/mwvjgapd", {
                method: "POST",
                signal: controller.signal,
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    name: form.name,
                    email: form.email,
                    reason: form.reason,
                    message: form.message,
                }),
            });

            if (res.ok) {
                setSubmitted(true);
            } else {
                setError(sendError(res.status));
            }
        } catch (err) {
            setError(err.name === "AbortError"
                ? "Sending took too long. Check your connection and try again"
                : "Couldn't reach the form service. Check your connection and try again");
        } finally {
            clearTimeout(timeout);
            setLoading(false);
        }
    };

    return (
        <Layout pageIndex={5}>
            <div className="contact-page">


                {/* ── HERO ── */}
                <div className="contact-hero page-hero">
                    <div className="contact-page-header">
                        <div>
                            <h1 className="page-title">Contact</h1>
                            <p className="page-sub">Reach out about a project or just to connect</p>
                        </div>
                        <LazyImg imageKey="snowman" className="contact-hero-photo" alt="Me building a snowman" skeleton={false} />
                    </div>
                </div>

                {/* ── BODY ── */}
                <div className="section contact-body">

                    {/* Links */}
                    <section className="contact-group" aria-labelledby="find-me">
                        <h2 id="find-me" className="contact-group-label">Find me</h2>
                        <ul className="contact-links">
                            <li>
                                <a href="https://www.linkedin.com/in/michael-p-reidy/" className="contact-link-row" target="_blank" rel="noreferrer">
                                    <Icon name="logo-linkedin" className="contact-link-icon" />
                                    <span className="contact-link-label">LinkedIn</span>
                                    <span className="contact-link-handle">michael-p-reidy</span>
                                    <Icon name="open-outline" className="contact-link-arrow" />
                                </a>
                            </li>
                            <li>
                                <a href="https://github.com/notred27" className="contact-link-row" target="_blank" rel="noreferrer">
                                    <Icon name="logo-github" className="contact-link-icon" />
                                    <span className="contact-link-label">GitHub</span>
                                    <span className="contact-link-handle">notred27</span>
                                    <Icon name="open-outline" className="contact-link-arrow" />
                                </a>
                            </li>
                            <li>
                                <a href="https://devpost.com/notred27" className="contact-link-row" target="_blank" rel="noreferrer">
                                    <Icon name="logo-devpost" className="contact-link-icon" />
                                    <span className="contact-link-label">Devpost</span>
                                    <span className="contact-link-handle">notred27</span>
                                    <Icon name="open-outline" className="contact-link-arrow" />
                                </a>
                            </li>
                            <li>
                                <a href="https://notred27.itch.io" className="contact-link-row" target="_blank" rel="noreferrer">
                                    <Icon name="logo-itchio" className="contact-link-icon" />
                                    <span className="contact-link-label">itch.io</span>
                                    <span className="contact-link-handle">notred27</span>
                                    <Icon name="open-outline" className="contact-link-arrow" />
                                </a>
                            </li>
                            <li className="contact-link-row contact-papers">
                                <Icon name="document-text-outline" className="contact-link-icon" />
                                <span className="contact-link-label">Papers</span>
                                <span className="contact-link-handle">
                                    <a className="text-link" href="https://arxiv.org/search/cs?searchtype=author&query=Reidy%2C+M" target="_blank" rel="noreferrer">arXiv</a>
                                    {" · "}
                                    <a className="text-link" href="https://orcid.org/0009-0002-6850-032X" target="_blank" rel="noreferrer">ORCID</a>
                                </span>
                            </li>
                        </ul>
                    </section>

                    {/* Form */}
                    <section className="contact-group" aria-labelledby="send-message">
                        <h2 id="send-message" className="contact-group-label">Message</h2>
                        <div className="contact-form-wrap">

                            <div role="status">
                              {submitted && (
                                <div className="form-success">
                                    <Icon name="checkmark-circle-outline" className="form-success-icon" />
                                    <h3>Message sent</h3>
                                    <p>Thanks for reaching out, {form.name.trim().split(/\s+/)[0]}. I'll get back to you as soon as I can.</p>
                                </div>
                              )}
                            </div>

                            {!submitted && (
                                <form onSubmit={handleSubmit} noValidate>
                                    <div className="form-row">
                                        <div className="form-field">
                                            <label htmlFor="name">Name</label>
                                            <input
                                                {...fieldProps("name")}
                                                type="text"
                                                autoComplete="name"
                                                maxLength={100}
                                                placeholder="Jane Smith"
                                            />
                                            <FieldError name="name" message={fieldErrors.name} />
                                        </div>
                                        <div className="form-field">
                                            <label htmlFor="email">Email</label>
                                            <input
                                                {...fieldProps("email")}
                                                type="email"
                                                autoComplete="email"
                                                maxLength={254}
                                                placeholder="jane@example.com"
                                            />
                                            <FieldError name="email" message={fieldErrors.email} />
                                        </div>
                                    </div>

                                    <fieldset className="form-field reason-field">
                                        <legend>Reason <span className="meta">optional</span></legend>
                                        <div className="reason-chips">
                                            {REASONS.map((r) => (
                                                <label key={r} className="reason-chip">
                                                    <input
                                                        type="radio"
                                                        name="reason"
                                                        value={r}
                                                        checked={form.reason === r}
                                                        onChange={handleChange}
                                                    />
                                                    <span>{r}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </fieldset>

                                    <div className="form-field">
                                        <label htmlFor="message">Message</label>
                                        <textarea
                                            {...fieldProps("message")}
                                            maxLength={5000}
                                            placeholder="Tell me what's on your mind"
                                        />
                                        <FieldError name="message" message={fieldErrors.message} />
                                    </div>

                                    {error && <p className="form-error" role="alert">{error}</p>}

                                    <button
                                        type="submit"
                                        className="btn btn-primary submit-btn"
                                        disabled={loading}
                                    >
                                        {loading ? "Sending…" : "Send message"}
                                    </button>
                                </form>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </Layout>
    );
}