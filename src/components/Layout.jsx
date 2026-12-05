import { useEffect, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';

import Router, { Logo } from "./Router";
import SocialLinks from './SocialLinks.jsx';
import FooterBlobs from './FooterBlobs.jsx';

// Indexed by pageIndex; error pages fall back to the home theme
const THEMES = ['home', 'about', 'experience', 'projects', 'papers', 'contact'];

// Browser tab titles, indexed like THEMES. The home page keeps the full site title
const TITLES = [null, 'About', 'Experience', 'Projects', 'Publications', 'Contact'];
const SITE_TITLE = 'Michael Reidy | CS Researcher & Full-Stack Developer';

export default function Layout({ children, pageIndex, title }) {
    const theme = THEMES[pageIndex ?? 0] ?? 'home';

    useLayoutEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const pageTitle = title ?? TITLES[pageIndex ?? 0];

    useEffect(() => {
        document.title = pageTitle ? `${pageTitle} · Michael Reidy` : SITE_TITLE;
    }, [pageTitle]);

    // Moves focus without putting a #main entry in the history
    const skipToContent = e => {
        e.preventDefault();
        const main = document.getElementById('main');
        main.focus({ preventScroll: true });
        main.scrollIntoView();
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <a href="#main" className="skip-link" onClick={skipToContent}>Skip to content</a>

            <Router pageIndex={pageIndex ?? 0} />

            <main id="main" tabIndex={-1} className='growToEnd'>
                {children}
            </main>

            <footer>
                <FooterBlobs />
                <div className="wrap footer-inner">
                    <Link to="/" className="logo-link"><Logo /></Link>
                    <div className="footer-side">
                        <SocialLinks withResume />
                        <p>Created with a lot of caffeine · © 2026 Michael Reidy</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
