import { useState, useRef } from 'react';
import gsap from 'gsap';

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const widgetRef = useRef(null);

    const toggleChat = () => {
        if (!isOpen) {
            widgetRef.current.style.display = 'block';
            gsap.fromTo(
                widgetRef.current,
                { opacity: 0, y: 50, scale: 0.9 },
                { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.2)' }
            );
        } else {
            gsap.to(widgetRef.current, {
                opacity: 0,
                y: 50,
                scale: 0.9,
                duration: 0.3,
                onComplete: () => { widgetRef.current.style.display = 'none'; },
            });
        }
        setIsOpen((prev) => !prev);
    };

    const handleSend = (e) => {
        e.preventDefault();
        const phoneNumber = '50241249264';
        const finalMessage =
            message.trim() === ''
                ? 'Hola, deseo información sobre sus servicios.'
                : message;
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(finalMessage)}`;

        const btn = e.currentTarget.querySelector('.chat-send-btn');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

        setTimeout(() => {
            window.open(url, '_blank');
            btn.innerHTML = originalHTML;
            setMessage('');
            toggleChat();
        }, 800);
    };

    return (
        <>
            {/* Chat Window */}
            <div className="chat-widget" ref={widgetRef}>
                {/* Header */}
                <div className="chat-header">
                    <div className="chat-header-left">
                        <div className="chat-avatar">
                            <div className="chat-avatar-inner">
                                <i className="fa-solid fa-robot"></i>
                            </div>
                            <div className="chat-online-dot"></div>
                        </div>
                        <div>
                            <p className="chat-header-name">Asistente Cyberfor</p>
                            <p className="chat-header-status">En línea</p>
                        </div>
                    </div>
                    <button className="chat-close-btn" onClick={toggleChat}>
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </div>

                {/* Body */}
                <div className="chat-body">
                    <div className="chat-msg">
                        <div className="chat-msg-robot">
                            <i className="fa-solid fa-robot"></i>
                        </div>
                        <div className="bot-message-bubble">
                            <p>
                                Hola, bienvenido a <strong>CYBERFOR SYSTEMS</strong>.
                            </p>
                            <p>¿Cómo podemos asegurar sus activos digitales hoy?</p>
                        </div>
                    </div>
                    <div className="chat-waiting">Esperando su consulta...</div>
                </div>

                {/* Footer */}
                <div className="chat-footer">
                    <form className="chat-form" onSubmit={handleSend}>
                        <textarea
                            id="chat-input"
                            className="chat-textarea"
                            rows={2}
                            placeholder="Escriba su mensaje aquí..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        />
                        <button type="submit" className="chat-send-btn">
                            <i className="fa-solid fa-paper-plane" style={{ fontSize: '0.75rem' }}></i>
                        </button>
                    </form>
                </div>
            </div>

            {/* Floating Toggle Button */}
            <button
                id="floating-toggle-btn"
                className="floating-toggle-btn"
                onClick={toggleChat}
                aria-label="Toggle chat"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <path d="M12 2v1" />
                    <g className="bot-eyes">
                        <path d="M9 10h.01" />
                        <path d="M15 10h.01" />
                    </g>
                </svg>
                <span className="floating-tooltip">Chat en vivo</span>
            </button>
        </>
    );
}
