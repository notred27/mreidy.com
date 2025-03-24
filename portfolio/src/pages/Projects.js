import Router from "../Router";

import twoTris from '../assets/2tris.png';
import aigc from '../assets/AIGC.png';
import catan from '../assets/catan.png';
import urready from '../assets/urready.png';
import fone from '../assets/fone.png';
import tt from '../assets/tt.png';
import link from '../assets/me.png'



function Projects() {

    return (
        <div>
            <Router pageIndex={3}/>

            <div style={{height:"100vh", display:"flex", flexDirection:"row", alignItems:"center", justifyContent:"space-evenly"}}>


                <div style={{position:"relative", height:"100vh", width:"250px", overflowY:"hidden"}}>

                    <div className = "scroll-text" style={{ display:"flex", flexDirection:"column", overflow:"hidden"}}>
                        <img  src = {twoTris} className="projectItem" />
                        <img  src = {aigc} className="projectItem" />
                        <img  src = {catan} className="projectItem" />
                        <img  src = {urready} className="projectItem" />
                        <img  src = {fone} className="projectItem" />
                        <img  src = {tt} className="projectItem" />


                    </div>

                    <div className = "scroll-text2" style={{ display:"flex", flexDirection:"column", overflow:"hidden"}}>
                        <img  src = {twoTris} className="projectItem" />
                        <img  src = {aigc} className="projectItem" />
                        <img  src = {catan} className="projectItem" />
                        <img  src = {urready} className="projectItem" />
                        <img  src = {fone} className="projectItem" />
                        <img  src = {tt} className="projectItem" />

                    </div>
                </div>
            
                <div style={{display:"flex", flexDirection:"column", alignItems:"center"}}>
                    <div style={{position:"relative", width:"60vw", height:"40vh", backgroundColor:"red", margin:"20px"}}>
                        <img src = {link} style={{position:"absolute", right:"0px", height:"25vh", top:"20%"}}></img>

                        <div style={{width:"50vw", height:"100%", backgroundColor:"green"}}>content</div>
                    </div>

                    <div style={{width:"60vw", height:"40vh", backgroundColor:"#1F271B", borderRadius:"20px", boxShadow:"-12px 12px #EE4266", color:"white", textAlign:"center"}}>
                        <h1>Settlers of Catan</h1>
                        <p>Lorem ipsum asds o ic asfdno  thisn asnmas lmas </p>
                    </div>

                </div>
            </div>




            have a section with all categories, and can click to highlight projects using that tech (e.g., java, python,...)
        </div>
        
    )
}

export default Projects;