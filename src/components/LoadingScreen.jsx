import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const BOOT_LINES = [
    { text: 'CYBERFOR OS v4.2.1 initializing...', delay: 0 },
    { text: 'Loading security modules............', delay: 320 },
    { text: '[OK] Firewall engine activated', delay: 680 },
    { text: '[OK] Threat Intelligence feed connected', delay: 1020 },
    { text: '[OK] Forensic analysis toolkit ready', delay: 1360 },
    { text: '[OK] OSINT collector online', delay: 1700 },
    { text: '[OK] Encryption layer established', delay: 2020 },
    { text: 'Authenticating secure channel........', delay: 2340 },
    { text: '► ACCESS GRANTED — Launching platform', delay: 2700 },
];

export default function LoadingScreen({ onComplete }) {
    const overlayRef = useRef(null);
    const progressBarRef = useRef(null);
    const [lines, setLines] = useState([]);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Animate progress bar
        const prog = { val: 0 };
        gsap.to(prog, {
            val: 100,
            duration: 3.2,
            ease: 'power1.inOut',
            onUpdate: () => setProgress(Math.round(prog.val)),
        });

        // Schedule terminal lines
        const timers = BOOT_LINES.map(({ text, delay }) =>
            setTimeout(() => {
                setLines((prev) => [...prev, text]);
            }, delay)
        );

        // Exit animation after all lines are shown
        const exitTimer = setTimeout(() => {
            gsap.to(overlayRef.current, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.inOut',
                onComplete,
            });
        }, 3400);

        return () => {
            timers.forEach(clearTimeout);
            clearTimeout(exitTimer);
        };
    }, [onComplete]);

    return (
        <div className="loader-overlay" ref={overlayRef}>
            {/* Animated grid background */}
            <div className="loader-grid" />
            <div className="loader-scanline" />

            {/* Corner brackets decoration */}
            <div className="loader-corner loader-corner--tl" />
            <div className="loader-corner loader-corner--tr" />
            <div className="loader-corner loader-corner--bl" />
            <div className="loader-corner loader-corner--br" />

            <div className="loader-content">
                {/* Logo */}
                <div className="loader-logo-wrap">
                    <img
                        src="https://res.cloudinary.com/di1yh1u6f/image/upload/v1771262908/logotiopo_blanco_slogantransparente_aixkli.png"
                        alt="CYBERFOR SYSTEMS"
                        className="loader-logo"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                        }}
                    />
                    <div className="loader-logo-fallback" style={{ display: 'none' }}>
                        <i className="fa-solid fa-shield-halved loader-logo-icon" />
                        <span className="loader-logo-text">CYBERFOR SYSTEMS</span>
                    </div>
                </div>

                {/* Terminal window */}
                <div className="loader-terminal">
                    <div className="loader-terminal-header">
                        <div className="loader-terminal-dot loader-terminal-dot--red" />
                        <div className="loader-terminal-dot loader-terminal-dot--yellow" />
                        <div className="loader-terminal-dot loader-terminal-dot--green" />
                        <span className="loader-terminal-title">CYBERFOR_OS :: BOOT_SEQUENCE</span>
                    </div>
                    <div className="loader-terminal-body">
                        {lines.map((line, i) => (
                            <div
                                key={i}
                                className={`loader-line ${line.startsWith('[OK]') ? 'loader-line--ok' : line.startsWith('►') ? 'loader-line--granted' : 'loader-line--default'}`}
                            >
                                <span className="loader-prompt">
                                    {line.startsWith('[OK]') ? '' : line.startsWith('►') ? '' : '$ '}
                                </span>
                                {line}
                                {i === lines.length - 1 && <span className="loader-cursor">▌</span>}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Progress bar */}
                <div className="loader-progress-wrap">
                    <div className="loader-progress-track">
                        <div
                            className="loader-progress-fill"
                            ref={progressBarRef}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="loader-progress-info">
                        <span className="loader-progress-label">SECURIZANDO ENTORNO...</span>
                        <span className="loader-progress-pct">{progress}%</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
