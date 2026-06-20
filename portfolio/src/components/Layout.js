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

            <hr/>

            <footer>
                
                <div className='footer-wrapper'>
                    <p style={{ color: 'white', fontSize: '14px', textAlign: 'center', display: 'block' }}>
                        <Link to="/contact" className='footer-link'>Contact</Link> | <a href='https://www.linkedin.com/in/michael-p-reidy/' className='footer-link'>Linkedin</a> | <a href='https://github.com/notred27' className='footer-link'>GitHub </a>
                    </p>
                    <p>© 2026 Michael Reidy. Made with caffeine.</p>
                    
                </div>


            </footer>
        </div>
    );
}
