
import { Link } from "react-router-dom";

import useWindow from "./hooks/useWindow";

import icon from './assets/sidebar.png';
import { useState } from "react";

function Router({ pageIndex }) {
    // Add an index, when this is recreated on another page use that index ot color it
    // Add functionality to keep track of selected page and change link colors
    const window = useWindow();
    // console.log(pageIndex)
    // console.log(window)

    // if(pageIndex == 0 || pageIndex == undefined) {
    //     document.getElementById("home").style.color = "#FF0000";
    // }


    const [isDropped, setIsDropped] = useState(false);


    return (

        <div>

            {window >= 800 ?
                <div id="router_header">
                    <Link className="routerLink" to={'/'}><h4 id="home" className={`${pageIndex === 0 ? "selectedHeaderItem" : "headerItem"}`}>Home</h4></Link>
                    <Link className="routerLink" to={'/about'}><h4 id="about" className={`${pageIndex === 1 ? "selectedHeaderItem" : "headerItem"}`}>About Me</h4></Link>
                    <Link className="routerLink" to={'/experience'}><h4 id="experience" className={`${pageIndex === 2 ? "selectedHeaderItem" : "headerItem"}`}>Professional Experience</h4></Link>
                    <Link className="routerLink" to={'/projects'}><h4 id="projects" className={`${pageIndex === 3 ? "selectedHeaderItem" : "headerItem"}`}>Projects</h4></Link>
                    <Link className="routerLink" to={'/papers'}><h4 id="paper" className={`${pageIndex === 4 ? "selectedHeaderItem" : "headerItem"}`}>Papers & Publications</h4></Link>

                    <div style={{ position: "absolute", right: "20px" }}>

                        <Link className="routerLink" to={'/contact'}><h4 id="contact" className={`${pageIndex === 5 ? "selectedHeaderItem" : "headerItem"}`}>Contact Me</h4></Link>
                    </div>

                </div>
                :

                <div id="router_header">
                    <img alt="dropdown-icon" src={icon} style={{ height: "35px", float: "right" }} onClick={() => setIsDropped(true)}></img>

                    {isDropped &&

                        <div>
                            <Link className="routerLink" to={'/'}><h4 id="home" className={`${pageIndex === 0 ? "selectedHeaderItem" : "headerItem"}`}>Home</h4></Link>
                            <Link className="routerLink" to={'/about'}><h4 id="about" className={`${pageIndex === 1 ? "selectedHeaderItem" : "headerItem"}`}>About Me</h4></Link>
                            <Link className="routerLink" to={'/experience'}><h4 id="experience" className={`${pageIndex === 2 ? "selectedHeaderItem" : "headerItem"}`}>Professional Experience</h4></Link>
                            <Link className="routerLink" to={'/projects'}><h4 id="projects" className={`${pageIndex === 3 ? "selectedHeaderItem" : "headerItem"}`}>Projects</h4></Link>
                            <Link className="routerLink" to={'/papers'}><h4 id="paper" className={`${pageIndex === 4 ? "selectedHeaderItem" : "headerItem"}`}>Papers & Publications</h4></Link>

                        </div>
                    }

                    <div style={{ position: "absolute", right: "20px" }}>

                        <Link className="routerLink" to={'/contact'}><h4 id="contact" className={`${pageIndex === 5 ? "selectedHeaderItem" : "headerItem"}`}>Contact Me</h4></Link>
                    </div>
                </div>
            }
        </div>


    )
}

export default Router;