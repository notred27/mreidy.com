import Router from "../Router";
import profilePic from "../assets/me.png"

function Home() {

    return (
        <div style={{height:"100vh", alignItems:"center"}}>
            <Router pageIndex={0}/>

            <div style={{display:"flex", justifyContent:"space-evenly", height:"100%", alignItems:"center"}}>

                <div style={{backgroundColor:"#1F271B", width:"30%", padding:"2%", borderRadius:"20px", boxShadow:"-15px 15px #BB4BE4"}}>
                    <div id="homeHeader">Hi, my name's 
                        <br/>
                        <span style={{color:"#EE4266"}}>Michael Reidy</span>, and I'm
                        <br/>
                        a <span style={{color:"#BB4BE4"}}>Software Engineer</span>.
                    </div>

                    <div style={{alignSelf:"left", fontWeight:"500", color:"white"}}>
                        Welcome to my website!
                    </div>
                </div>


                <img src = {profilePic} style={{height:"60vh", alignSelf:"flex-end"}} />

            </div>
           
        </div>
        
    )
}

export default Home;