import Layout from '../../components/Layout.js'; 

import './error.css';

function UnderConstructionPage() {
    return (
        <Layout pageIndex={-2}>
            <h1 className='errorcodeText'>Under Construction</h1>
            <h1 className='errorcodeSubtitle'>I'm still in the process of building this page! Check back later to see if I'm finished.</h1>
        </Layout>
    );
}

export default UnderConstructionPage;
