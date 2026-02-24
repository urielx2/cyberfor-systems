import { useState, useEffect } from 'react';

// Launch date: 90 days from now → May 24, 2026
const LAUNCH_DATE = new Date('2026-05-24T00:00:00');

function pad(n) {
    return String(n).padStart(2, '0');
}

export default function Countdown() {
    const [timeLeft, setTimeLeft] = useState(calcTimeLeft());

    function calcTimeLeft() {
        const diff = LAUNCH_DATE - new Date();
        if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        return {
            days: Math.floor(diff / (1000 * 60 * 60 * 24)),
            hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((diff / 1000 / 60) % 60),
            seconds: Math.floor((diff / 1000) % 60),
        };
    }

    useEffect(() => {
        const timer = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
        return () => clearInterval(timer);
    }, []);

    const units = [
        { label: 'Días', value: timeLeft.days },
        { label: 'Horas', value: timeLeft.hours },
        { label: 'Minutos', value: timeLeft.minutes },
        { label: 'Segundos', value: timeLeft.seconds },
    ];

    return (
        <div className="countdown-wrapper" id="countdown-section">
            <p className="countdown-label">
                <i className="fa-solid fa-rocket" style={{ marginRight: '0.5rem' }}></i>
                Lanzamiento en:
            </p>
            <div className="countdown-grid">
                {units.map(({ label, value }) => (
                    <div className="countdown-card" key={label}>
                        <span className="countdown-value">{pad(value)}</span>
                        <span className="countdown-unit">{label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
