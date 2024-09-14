
import { Link } from "react-router-dom";


function Router({pageIndex}) {
// Add an index, when this is recreated on another page use that index ot color it
    // Add functionality to keep track of selected page and change link colors

    console.log(pageIndex)

    // if(pageIndex == 0 || pageIndex == undefined) {
    //     document.getElementById("home").style.color = "#FF0000";
    // }

    return (
        <div id = "router_header">
            <Link className="routerLink" to={'/'}><h4 id = "home" className='headerItem'>Home</h4></Link>
            <Link className="routerLink" to={'/about'}><h4 id = "about" className='headerItem'>About Me</h4></Link>
            <Link className="routerLink" to={'/experience'}><h4 id = "experience" className='headerItem'>Professional Experience</h4></Link>
            <Link className="routerLink" to={'/projects'}><h4 id = "projects" className='headerItem'>Projects</h4></Link>
            <Link className="routerLink" to={'/papers'}><h4 id = "paper" className='headerItem'>Papers & Publications</h4></Link>

            <h4 className='headerEnd'>Contact Me</h4>
      </div>
    )
}

export default Router;