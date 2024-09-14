import Router from "../Router";

function ErrorPage() {

    return (
        <div>
            <Router pageIndex={-1}/>

            <div>error</div>
        </div>
        
    )
}

export default ErrorPage;