import { Link } from 'react-router-dom';
import Layout from '../../components/Layout.jsx';

import './error.css';

function UnderConstructionPage() {
    return (
        <Layout pageIndex={-2} title="Under construction">
            <div className="wrap error-page">
                <span className="pixel-tile" aria-hidden="true" />
                <h1 className="page-title">Under construction</h1>
                <p>I'm still building this page. Check back later</p>
                <Link to="/" className="btn btn-primary">Back to home</Link>
            </div>
        </Layout>
    );
}

export default UnderConstructionPage;
