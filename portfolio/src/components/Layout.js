import { Link } from 'react-router-dom';

import Router from "./Router";
import ScrollToTop from './ScrollToTop.js';


export default function Layout({ children, pageIndex }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <ScrollToTop />

            <Router pageIndex={pageIndex ?? 0} />

            <main className='growToEnd'>
                {children}
            </main>

            <footer>

                <span style={{ color: 'white', fontSize: '14px', textAlign: 'center', display: 'block' }}>
                    <Link to="/contact" style={{ color: "white" }}>Contact Me</Link> | <a href='https://www.linkedin.com/in/michael-p-reidy/' style={{ color: "white" }}>Linkedin</a> | <a href='https://github.com/notred27' style={{ color: "white" }}>GitHub </a>

                </span>
                &copy; 2025 — Michael Reidy
            </footer>
        </div>
    );
}
