import Layout from '../../components/Layout.js'; 

import './error.css';

function ErrorPage() {
    return (
        <Layout pageIndex={-1}>
            <h1 className='errorcodeText'>404</h1>
            <h1 className='errorcodeSubtitle'>Whoops, looks like something went wrong...</h1>
        </Layout>
    );
}

export default ErrorPage;
