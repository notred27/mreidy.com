import Router from "../../Router";
import profilePic from "../../assets/me.png"
// import name from "../assets/name.png"
import { Link } from "react-router-dom";
import linkedin from "../../assets/logos/linkedin.png"
import github from "../../assets/logos/github.png"
import email from "../../assets/logos/email.png"



import InfoCard from "./InfoCard.js";

function Home() {

    return (
        <div style={{ height: "100vh", alignItems: "center" }}>
            <Router pageIndex={0} />


            <div class="landing-container noise" >
                <img src={profilePic} alt="Profile" class="landing-image" />
                <div class="landing-text">


                    <h3>Hi, I'm</h3>

                    <h1>Michael Reidy</h1>
                    <p>I'm a software engineer creating everything from full-stack web applications to end-to-end AI systems. I specialize in Python, React, and Java, and I’m always open to exploring new technologies to solve problems.</p>

                    <div style={{ maxWidth: "480px" }}>

                        <img src={github} alt="linkedin" style={{ height: "40px" }}></img>
                        <img src={linkedin} alt="linkedin" style={{ height: "40px" }}></img>
                        <img src={email} alt="linkedin" style={{ height: "40px" }}></img>


                        <Link className="routerLink" to={'/about'}>

                            <button>Learn More</button>
                        </Link>


                        {/* <Link className="routerLink" to={'/contact'}>
                            <button>Contact Me</button>

                        </Link> */}


                    </div>

                </div>
            </div>


            <section>



                <h1>Some things I'm passionate about are</h1>



                <div className="homeCardContainer">
                    <div className="sectionCard gradient-purple">
                        <h2>Deep-Learning</h2>
                    </div>

                    <InfoCard
                        title={"Game Design"}
                        desc={"Author of papers on electoral control!"}
                        linkText={"Explore My Papers"}
                        linkDir={"/papers"}
                        bg={"gradient-blue"}
                    />

                    <InfoCard
                        title={"Game Design"}
                        desc={"Creator of multiple first-place game jam projects, and more!"}
                        linkText={"Explore My Games"}
                        linkDir={"/projects"}
                        bg={"gradient-green"}
                    />


                    <InfoCard
                        title={"Web Dev"}
                        desc={""}
                        linkText={"Explore My Websites"}
                        linkDir={"/projects"}
                        bg={"gradient-lime"}
                    />

                </div>

            </section>


            <footer>

                Created by Michael Reidy, 2025
            </footer>


        </div>

    )
}

export default Home;