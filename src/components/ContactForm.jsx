import { useState } from 'react';

const WHATSAPP_NUMBER = '50241249264';
const EMAIL = 'contacto@cyberforsys.gt';

const SERVICES_OPTIONS = [
    'Ciberseguridad / Pentesting',
    'Cómputo Forense',
    'OSINT / Investigación Digital',
    'Recuperación de Datos',
    'Respuesta a Incidentes',
    'Otro',
];

export default function ContactForm() {
    const [form, setForm] = useState({ name: '', email: '', service: '', message: '' });
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.message) return;

        setSending(true);

        const text =
            `*Nueva consulta desde CyberFor Web*\n\n` +
            `👤 *Nombre:* ${form.name}\n` +
            `📧 *Email:* ${form.email || 'No proporcionado'}\n` +
            `🛡️ *Servicio:* ${form.service || 'No especificado'}\n\n` +
            `💬 *Mensaje:*\n${form.message}`;

        setTimeout(() => {
            window.open(
                `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
                '_blank'
            );
            setSending(false);
            setSent(true);
            setForm({ name: '', email: '', service: '', message: '' });
            setTimeout(() => setSent(false), 5000);
        }, 800);
    };

    return (
        <div className="contact-form-wrapper" id="contact-form-section">
            {/* Section Header */}
            <div className="cf-header">
                <div className="cf-icon-badge">
                    <i className="fa-solid fa-satellite-dish"></i>
                </div>
                <h3 className="cf-title">Solicitar Información</h3>
                <p className="cf-subtitle">
                    Responderemos en menos de <strong>24 horas</strong>
                </p>
            </div>

            {/* Success Message */}
            {sent && (
                <div className="cf-success">
                    <i className="fa-solid fa-circle-check"></i>
                    &nbsp; Mensaje enviado — ¡Nos comunicaremos pronto!
                </div>
            )}

            <form className="cf-form" onSubmit={handleSubmit} noValidate>
                {/* Row 1: Name + Email */}
                <div className="cf-row">
                    <div className="cf-field">
                        <label className="cf-label" htmlFor="cf-name">
                            <i className="fa-regular fa-user cf-label-icon"></i> Nombre *
                        </label>
                        <input
                            id="cf-name"
                            name="name"
                            type="text"
                            className="cf-input"
                            placeholder="Tu nombre completo"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="cf-field">
                        <label className="cf-label" htmlFor="cf-email">
                            <i className="fa-regular fa-envelope cf-label-icon"></i> Email
                        </label>
                        <input
                            id="cf-email"
                            name="email"
                            type="email"
                            className="cf-input"
                            placeholder="correo@ejemplo.com"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Row 2: Service select */}
                <div className="cf-field">
                    <label className="cf-label" htmlFor="cf-service">
                        <i className="fa-solid fa-shield-halved cf-label-icon"></i> Servicio de interés
                    </label>
                    <select
                        id="cf-service"
                        name="service"
                        className="cf-input cf-select"
                        value={form.service}
                        onChange={handleChange}
                    >
                        <option value="">— Seleccionar servicio —</option>
                        {SERVICES_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </div>

                {/* Row 3: Message */}
                <div className="cf-field">
                    <label className="cf-label" htmlFor="cf-message">
                        <i className="fa-regular fa-message cf-label-icon"></i> Mensaje *
                    </label>
                    <textarea
                        id="cf-message"
                        name="message"
                        className="cf-input cf-textarea"
                        placeholder="Describe brevemente tu necesidad o incidente..."
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className={`cf-submit ${sending ? 'cf-submit--loading' : ''}`}
                    disabled={sending}
                >
                    {sending ? (
                        <>
                            <i className="fa-solid fa-spinner fa-spin"></i>
                            &nbsp; Preparando mensaje...
                        </>
                    ) : (
                        <>
                            <i className="fa-brands fa-whatsapp"></i>
                            &nbsp; Enviar por WhatsApp
                        </>
                    )}
                </button>
            </form>

            {/* Alternative contacts */}
            <div className="cf-alt-contacts">
                <a href={`mailto:${EMAIL}`} className="cf-alt-link">
                    <i className="fa-regular fa-envelope"></i>
                    <span>{EMAIL}</span>
                </a>
                <span className="cf-alt-sep">·</span>
                <a href="tel:+50244250242" className="cf-alt-link">
                    <i className="fa-solid fa-phone"></i>
                    <span>+502 4425-0242</span>
                </a>
            </div>
        </div>
    );
}
