import { Link, useRouteError } from 'react-router-dom';
import Layout from '../../components/Layout.jsx';

import './error.css';

function ErrorPage() {
    // Set when a page crashed or failed to load, and empty for an unknown address
    const error = useRouteError();

    if (error && error.status !== 404) {
        return (
            <Layout pageIndex={-1} title="Something went wrong">
                <div className="wrap error-page">
                    <span className="pixel-tile" aria-hidden="true" />
                    <h1 className="page-title">Something went wrong</h1>
                    <p>This page didn't load properly. Reloading usually fixes it</p>
                    <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload page</button>
                </div>
            </Layout>
        );
    }

    return (
        <Layout pageIndex={-1} title="Page not found">
            <div className="wrap error-page">
                <span className="pixel-tile" aria-hidden="true" />
                <h1 className="page-title">Page not found</h1>
                <p>That address doesn't match anything on this site</p>
                <Link to="/" className="btn btn-primary">Back to home</Link>
            </div>
        </Layout>
    );
}

export default ErrorPage;
