


import tmp from '../../assets/2tris.png'


function VerticalInfo() {


    return (
        <div style={{display:"flex", flexDirection:"row", height:"fit-content", flexBasis:"30%", flexWrap:"wrap", justifyContent:"space-around", alignItems:"center", marginTop:"1.4em"}}>
            {/* Change this to flexboxes so that when the screen gets too small, it all wraps into a single column */}
            <div style={{display:"flex", flexDirection:"row"}}>
                <div className = "aboutItem" style={{width:"40vw"}}>
                    <h3 style={{margin:"0"}}>
                        Hi, I'm <span style={{color:"#3551E4", fontWeight:"bold"}}>Michael</span>, an
                        undergraduate at 
                        the <span style={{color:"#EE4266", fontWeight:"bold"}}>University of Rochester</span> who's
                        pursuing a <span style={{color:"#BB4BE4", fontWeight:"bold"}}>B.S. in Computer Science</span> and 
                        a <span style={{color:"#BB4BE4", fontWeight:"bold"}}>Minor in Mathematics</span>.

                    </h3>


                    

                </div>

                <div className = "aboutItem">
                    <img src = {tmp} style={{width:"25vw", minWidth:"200px"}}></img>
                </div>


            </div>
            

            <div className = "aboutItem" style={{width:"80vw"}}>
                <h3 style={{margin:"0"}}>My main areas of interest are:</h3>


                <li><span style={{color:"#EE4266", fontWeight:"bold"}}>Computer Vision and Deep Learning</span>: Creating
                both shallow and deep learning architecture to identify AI-generated content.

                </li>
                <br/>

                <li><span style={{color:"#BB4BE4", fontWeight:"bold"}}>Computational Complexity</span>: Analyzing 
                and classifying the runtime of algorithms.

                </li>
                <br/>


                <li><span style={{color:"#80A0FF", fontWeight:"bold"}}>Computational Social Choice (COMSOC)</span>: Analyzing
                the complexity of different election systems to determine vulnerabilities.
                
                </li>
                <br/>

                <li><span style={{color:"#EE4266", fontWeight:"bold"}}>Full-Stack Development</span>: Building
                powerful applications that are satisfying to use.
                
                </li>

            </div>

            <div style={{display:"flex", flexDirection:"row"}}>
                <div className = "aboutItem">
                    <img src = {tmp} style={{width:"25vw", minWidth:"200px"}}></img>

                </div>

                <div className = "aboutItem" style={{width:"40vw"}}>
                    <h3 style={{margin:"0"}}>
                        On campus, I'm part of the <span style={{color:"#BB4BE4", fontWeight:"bold"}}>Music Interest Floor</span> and <span style={{color:"#80A0FF", fontWeight:"bold"}}>Rochester Design Hub</span>.
                    </h3>

                    <br/>

                    <h3 style={{margin:"0"}}>
                        In my spare time, I enjoy:
                    </h3>

                    <li>Listening to music (especially Jazz & Alternative),</li>
                    <li>Reading Sci-fi books,</li>
                    {/* <li>Hanging out with friends,</li> */}
                    <li>And creating any kind of art (e.g., sketches, 3D models, UI layouts, etc.).</li>

                </div>


            </div>
            






          


        </div>
        
    )
}

export default VerticalInfo;