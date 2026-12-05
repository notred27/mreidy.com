import { Link } from 'react-router-dom';
import Layout from '../../components/Layout.js';

import './error.css';

function ErrorPage() {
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
