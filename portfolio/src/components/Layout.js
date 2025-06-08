// src/components/Layout.js
import Router from "../Router";

export default function Layout({ children, pageIndex }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Router pageIndex={pageIndex ?? 0} />

            <main className='growToEnd'>
                {children}
            </main>

            <footer>
                Michael Reidy, 2025
            </footer>
        </div>
    );
}
