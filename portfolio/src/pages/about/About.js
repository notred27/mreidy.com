import { useState } from 'react';

import { Link } from 'react-router-dom';

import Layout from '../../components/Layout.js';
import InfoCard from '../home/InfoCard.js';
import LazyImg from '../../components/LazyImg.js';

import pbkLogo from '../../assets/logos/pbk.avif';
import urLogo from '../../assets/logos/ur.jfif';
import melLogo from '../../assets/logos/mel.png';



import trisImg from '../../assets/projectPreview/tris-logo.png';
import turingImg from '../../assets/projectPreview/tt.png';
import pressureImg from '../../assets/projectPreview/under-pressure.gif';
import flameImg from '../../assets/projectPreview/flame-gif.gif';

import './about.css';



function About() {
    const [isShowingAwards, setIsShowingAwards] = useState(false);


    function toggleAwards() {
        setIsShowingAwards(!isShowingAwards);
    }

    return (
        <Layout pageIndex={1}>

            <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-evenly", alignItems: "center", flexWrap: "wrap", marginTop: '50px', marginBottom: '50px' }}>

                {/* <img loading='eager' src="/images/webP/snowman.webp" alt='me building a snowman' style={{ height: "300px", paddingLeft: "50px", paddingRight: "50px" }} /> */}


                <LazyImg
                    imageKey="snowman"
                    style={{height: "300px", paddingLeft: "50px", paddingRight: "50px" }}
                    alt="Me building a snowman"
                />

                <p className='aboutText'>
                    Hi, I'm <strong>Michael</strong> — a software engineer with a passion for creating innovative solutions that make a difference.

                    My main areas of interest are:
                </p>

            </div>




            <div className="areas-grid">
                <div>
                    <span>Deep Learning / Vision</span>:

                    <p className='areaText'>
                        Creating shallow and deep learning architecture to identify AI-generated content.
                    </p>
                </div>

                <div>
                    <span>Full-Stack Development</span>

                    <p className='areaText'>
                        Building powerful applications that are satisfying to use.
                    </p>
                </div>

                <div>
                    <span>Computational Complexity</span>

                    <p className='areaText'>
                        Analyzing and classifying the runtime of algorithms.
                    </p>
                </div>

                <div>
                    <span>Computational Social Choice</span>

                    <p className='areaText'>
                        Analyzing the complexity of different election systems to determine vulnerabilities.
                    </p>
                </div>
            </div>



            <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-evenly", alignItems: "center", flexWrap: "wrap", marginTop: '50px', marginBottom: '50px' }}>



                <p className='aboutText'>
                    I'm also a recent graduate from
                    the <span style={{ color: "#EE4266", fontWeight: "bold" }}>University of Rochester</span>,
                    where I earned a <span style={{ color: "#BB4BE4", fontWeight: "bold" }}>B.S. in Computer Science</span> and
                    a <span style={{ color: "#BB4BE4", fontWeight: "bold" }}>Minor in Mathematics</span>.
                </p>

                <LazyImg
                    imageKey="rush"
                    style={{ height: "200px" }}
                    alt="Rush Rhees Library at the University of Rochester"
                />
            </div>

            <div className='education-container'>
                <div style={{ textAlign: "center" }}>
                    <img src={melLogo} alt='ur-logo' className='education-logo' />
                    <h3 style={{ margin: "0px" }}>University of Rochester: Hajim School of Engineering</h3>
                </div>


                <div style={{ maxWidth: "800px", margin: "0 auto", padding: "1rem" }}>
                    <h3 style={{ marginBottom: "2px" }}>B.S. in Computer Science; Mathematics Minor</h3>
                    <i>Cum Laude, High Distinction</i>
                    <p><strong>GPA:</strong> 3.87 / 4.0</p>

                    <button className='expandAwards' onClick={toggleAwards}>{
                        isShowingAwards ?
                            "Hide"
                            :
                            "Display"
                    } Awards
                        {
                            isShowingAwards ?
                                <ion-icon name='caret-up-outline' />
                                :
                                <ion-icon name='caret-down-outline' />
                        }
                    </button>


                    <div className={`awards-container ${isShowingAwards ? 'show' : ''}`}>

                        <div className='award-item'>
                            <img loading='lazy' src={pbkLogo} alt="phi beta kappa logo" className='award-logo' />
                            <div>
                                <strong>Phi Beta Kappa:</strong>
                                <p>America's most prestigious honor society, awarded membership as one of the top students of UR's 2025 graduating class.</p>
                            </div>
                        </div>


                        <div className='award-item'>
                            <img loading='lazy' src={urLogo} alt="ur logo" className='award-logo' />
                            <div>
                                <strong>Excellence in Undergraduate Research Award:</strong>
                                <p>Awarded for significant research achievements, including publications and conference presentations.</p>
                            </div>
                        </div>


                        <div className='award-item'>
                            <img loading='lazy' src={urLogo} alt="ur logo" className='award-logo' />
                            <div>
                                <strong>Undergraduate Research Grant:</strong>
                                <p>Funded the publication of an IEEE paper on deep learning for AI content detection.</p>
                            </div>
                        </div>

                        <div className='award-item'>
                            <img loading='lazy' src={urLogo} alt="ur logo" className='award-logo' />
                            <div>
                                <strong>Xerox Technology Scholarship:</strong>
                                <p>Awarded for excellence and passion in information technology and computer science.</p>
                            </div>
                        </div>
                    </div>



                </div>
            </div>




            <p className='aboutText out-gallery-caption' style={{ width: "90%", textAlign: "center", margin: "0 auto" }}>
                Beyond academics, I was part of the <span style={{ color: "#BB4BE4", fontWeight: "bold" }}>Music Interest Floor</span> and <span style={{ color: "#80A0FF", fontWeight: "bold" }}>Rochester Design Hub</span>.
            </p>



            <div className="image-gallery">
                <figure>
                    <LazyImg
                        imageKey="people"
                        style={{ maxHeight: "200px", maxWidth: "200px" }}
                        alt="Friends and I in the snow"
                    />
                </figure>

                <p className='aboutText gallery-caption' style={{ width: "90%", textAlign: "center", margin: "0 auto", marginTop: "10px" }}>
                    Beyond academics, I was part of the <span style={{ color: "#BB4BE4", fontWeight: "bold" }}>Music Interest Floor</span> and <span style={{ color: "#80A0FF", fontWeight: "bold" }}>Rochester Design Hub</span>.
                </p>
                <figure>
                    <LazyImg
                        imageKey="people2"
                        style={{ maxHeight: "200px", maxWidth: "200px" }}
                        alt="Music Interest floor formal"
                    />
                </figure>
            </div>

            <p className='aboutText' style={{ width: "90%", textAlign: "center", margin: "0 auto", marginTop: "20px", marginBottom: "20px" }}>
                I also regularly participated in <strong>hackathons</strong>, where my friends and I developed <strong>multiple games</strong>.
            </p>


            <div className="game-grid">
                <div className="game-card">
                    <Link to="/projects/two-tris" style={{ textDecoration: "none", color: "inherit" }}>

                        <img loading='lazy' src={trisImg} alt="2-Tris" />
                        <div>
                            <strong>Dandyhacks&nbsp;'22</strong><br />
                            <em>2-Tris</em>

                            <p className='hackathonAward'>
                                🥇 1st Place in Entertainment Track
                                <br />
                                🥇 Best UI/UX
                            </p>

                        </div>
                    </Link>

                </div>

                <div className="game-card">
                    <Link to="/projects/turing-trouble" style={{ textDecoration: "none", color: "inherit" }}>

                        <img loading='lazy' src={turingImg} alt="Turing Trouble" />
                        <div>
                            <strong>Dandyhacks&nbsp;'23</strong><br />
                            <em>Turing Trouble</em>

                            <p className='hackathonAward'>
                                🥇 1st Place in Entertainment Track
                            </p>

                        </div>
                    </Link>

                </div>


                <div className="game-card">
                    <Link to="/projects/under-pressure" style={{ textDecoration: "none", color: "inherit" }}>

                        <img loading='lazy' src={pressureImg} alt="Under Pressure" />
                        <div>
                            <strong>Dandyhacks&nbsp;'24</strong><br />
                            <em>Under Pressure</em>

                            <p className='hackathonAward'>
                                🥇 1st Place in Entertainment Track
                                <br />
                                🥇 1st Place Overall
                            </p>


                        </div>
                    </Link>

                </div>


                <div className="game-card">
                    <Link to="/projects/flames-legacy" style={{ textDecoration: "none", color: "inherit" }}>

                        <img loading='lazy' src={flameImg} alt="Flame's Legacy" />
                        <div>
                            <strong>Excalibur Game Jam '25</strong><br />
                            <em>Flame’s Legacy</em>

                            <p className='hackathonAward'>
                                🥇 1st Place Overall
                            </p>
                        </div>
                    </Link>

                </div>

            </div>




            <div className="image-gallery">
                <figure>
                    <LazyImg
                        imageKey="hackathon"
                        alt="Dandyhacks 2023 Team"
                    />
                    <figcaption>Dandyhacks 2023 – Turing Trouble</figcaption>
                </figure>
                <figure>
                    <LazyImg
                        imageKey="xcal"
                        alt="Excalibur Game Jam Team"
                    />
                    <figcaption>Excalibur Game Jam 2025 – Flame’s Legacy</figcaption>
                </figure>
            </div>



            <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-evenly", alignItems: "center", flexWrap: "wrap", marginTop: '50px', marginBottom: '50px' }}>

                <LazyImg
                    imageKey="out"
                    style={{ height: "250px", paddingLeft: "50px", paddingRight: "50px" }}
                    alt="3D render I made"
                />
                <p className='aboutText'>

                    <span>In my spare time, I enjoy:</span>

                    <ul className='areaText' style={{ marginTop: "5px", textAlign: "left" }}>
                        <li>Listening to music (especially Jazz & Indie Pop ),</li>
                        <li>Reading Sci-fi books,</li>
                        <li>Creating any kind of art (e.g., sketches, 3D models, UI layouts, etc.).</li>
                        <li>Creating side projects for my friends and I to use.</li>
                    </ul>

                </p>

            </div>


            <p className='aboutText' style={{ width: "90%", textAlign: "center", margin: "0 auto", marginTop: "20px", marginBottom: "20px" }}>Feel free to keep reading on to learn about</p>

            <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "center", marginBottom: "50px" }}>

                <InfoCard
                    title="My Projects"
                    desc="Creator of practical AI systems, games, tools, and more!"
                    linkText="Explore My Projects"
                    linkDir="/projects"
                    bg="gradient-purple"
                />

                <InfoCard
                    title="My Papers"
                    desc="Author of papers related to AI detection, computational social choice, and multiple critiques!"
                    linkText="Explore My Papers"
                    linkDir="/papers"
                    bg="gradient-green"
                />


            </div>

        </Layout>

    )
}

export default About;