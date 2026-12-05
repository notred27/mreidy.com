import { useEffect, useRef, useState } from "react";

import { Link, useLocation } from "react-router-dom";

import useWindow from "../hooks/useWindow";
import "./Router.css";
import Icon from './Icon.jsx';

const LINKS = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/experience', label: 'Experience' },
    { to: '/projects', label: 'Projects' },
    { to: '/papers', label: 'Publications' },
    { to: '/contact', label: 'Contact' },
];

export function Logo() {
    return (
        <span className="logo">mReidy<span className="logo-dot">.</span><span className="logo-tld">com</span></span>
    );
}

function Router({ pageIndex }) {
    const width = useWindow();

    const [isDropped, setIsDropped] = useState(false);
    const isWide = width >= 900;

    const { key: locationKey } = useLocation();
    const buttonRef = useRef(null);

    // Any navigation closes the menu, including a tap on the current page's link
    useEffect(() => setIsDropped(false), [locationKey, isWide]);

    useEffect(() => {
        if (!isDropped) return;

        const handleKeyDown = e => {
            if (e.key !== 'Escape') return;
            setIsDropped(false);
            buttonRef.current?.focus();
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isDropped]);

    const links = LINKS.map((link, i) => (
        <Link key={link.to} to={link.to} className="nav-link" aria-current={pageIndex === i ? 'page' : undefined}>
            {link.label}
        </Link>
    ));

    return (
        <div id="router-header-wrapper">
            <nav id="router_header" className="wrap">
                <Link to="/" className="logo-link"><Logo /></Link>

                {isWide ? (
                    <div className="nav-links">{links}</div>
                ) : (
                    <>
                        <button
                            ref={buttonRef}
                            type="button"
                            className="menu-button"
                            aria-label="Menu"
                            aria-expanded={isDropped}
                            onClick={() => setIsDropped(d => !d)}
                        >
                            <Icon name={isDropped ? "close-outline" : "menu-outline"} />
                        </button>
                        {/* Catches outside taps, so closing the menu doesn't also open what's underneath */}
                        {isDropped && <div className="menu-backdrop" aria-hidden="true" onClick={() => setIsDropped(false)} />}
                        {/* Stays mounted so it can animate both ways from the button */}
                        <div className={`mobile-menu-dropdown${isDropped ? ' is-open' : ''}`}>{links}</div>
                    </>
                )}
            </nav>
        </div>
    );
}

export default Router;
