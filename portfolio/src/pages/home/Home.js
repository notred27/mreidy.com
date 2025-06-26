import { Link } from 'react-router-dom';

import Layout from '../../components/Layout.js';
import InfoCard from './InfoCard.js';

import linkedin from '../../assets/logos/linkedin.webp'
import github from '../../assets/logos/github.webp'
import orcid from '../../assets/logos/ORCID.png'

import resumeFile from '../../assets/files/resume.pdf'

import './home.css';
import './gradient.css';



function Home() {

    return (
        <Layout pageIndex={0}>

            <div class='landing-container noise' >

                <img
                    src="/images/me.webp"
                    alt="Hero"
                    class='landing-image'
                />


                <div class='landing-text'>

                    <h3 className='hero-float-text'>Hi, I'm</h3>
                    <h1>Michael Reidy</h1>

                    <h3 className='jobText'>
                        <ion-icon name='briefcase-outline' /> Agency Lending Team SWE, Goldman Sachs
                        {/* | <ion-icon name='location-sharp'  /> Boston, MA */}
                    </h3>

                    <p>I'm a software engineer creating everything from full-stack web applications to end-to-end AI systems. I specialize in Python, React, and Java, and I’m always open to exploring new technologies to solve problems.</p>


                    <div id='heroLinks'>
                        <a href='https://github.com/notred27' >
                            <img src={github} alt='github' className='heroLinkIcon' />
                        </a>

                        <a href='https://www.linkedin.com/in/michael-p-reidy/'>
                            <img src={linkedin} alt='linkedin' className='heroLinkIcon' />
                        </a>

                        <a href='https://orcid.org/0009-0002-6850-032X'>
                            <img src={orcid} alt='orcid' className='heroLinkIcon' />
                        </a>

                        <a href={resumeFile}>
                            <ion-icon name='document-text-outline' style={{ fontSize: '40px', color: 'white' }} />
                        </a>

                        <Link className='routerLink learnMoreBtn' to="/about">
                            <button>Learn More</button>
                        </Link>
                    </div>
                </div>
            </div>

            <section>
                <h1 className='homeHeader' >Some areas I'm passionate about are:</h1>

                <div className='homeCardContainer'>
                    <InfoCard
                        title="Deep Learning"
                        desc="Creator of AI systems and author of papers on AIGC detection!"
                        linkText="Explore My Projects"
                        linkDir="/projects"
                        bg="gradient-purple"
                    />

                    <InfoCard
                        title="Game Design"
                        desc="Creator of multiple first-place game jam projects, and more!"
                        linkText="Explore My Games"
                        linkDir="/projects"
                        bg="gradient-green"
                    />

                    <InfoCard
                        title="Computational Complexity"
                        desc="Author of papers on electoral control and critiques of P versus NP"
                        linkText="Explore My Papers"
                        linkDir="/papers"
                        bg="gradient-blue"
                    />

                    <InfoCard
                        title="Web Dev"
                        desc="Designer of multiple websites and applications!"
                        linkText="Explore My Websites"
                        linkDir="/projects"
                        bg="gradient-lime"
                    />
                </div>
            </section>

            <section >
                <h1 className='homeHeader' >My Latest Projects</h1>


            </section>

            <section >
                <h1 className='homeHeader'>Contact Me</h1>
            </section>

        </Layout>

    )
}

export default Home;