import { useEffect, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';

import Router, { Logo } from "./Router";
import SocialLinks from './SocialLinks.js';
import FooterBlobs from './FooterBlobs.js';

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

    return (
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Router pageIndex={pageIndex ?? 0} />

            <main className='growToEnd'>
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
