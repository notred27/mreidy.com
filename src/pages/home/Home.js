import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import Layout from '../../components/Layout.js';
import InfoCard from './InfoCard.js';

import linkedin from '../../assets/logos/linkedin.webp';
import github from '../../assets/logos/github.webp';
import orcid from '../../assets/logos/ORCID.png';
import resumeFile from '../../assets/files/resume.pdf';
import neuralNetIcon from '../../assets/icons/neural-net.svg';
import gameControllerIcon from '../../assets/icons/game-controller.svg';
import browserIcon from '../../assets/icons/browser.svg';
import complexityHierarchyIcon from '../../assets/icons/complexity-hierarchy.svg';

import './home.css';
import './gradient.css';





const LATEST_PROJECTS = [
    {
        tag: 'Web · React',
        title: 'Rifting Wrapped',
        desc: 'React app with 200+ users for tracking your League of Legends statistics and trends. Riot approved.',
        techs: ['React', 'MongoDB', 'Render'],
        href: '/projects/rifting-wrapped',
    },
    {
        tag: 'ML · Research',
        title: 'AI-Generated Image Classifiers',
        desc: 'Deep learning + CFA interpolation classifiers for identifying AIGC. Published at IEEE BigData.',
        techs: ['Python', 'MATLAB', 'IEEE'],
        href: '/projects/aigc',
    },
    {
        tag: 'Chrome · ML',
        title: 'URaBOT',
        desc: 'Fine-tuned DeBERTa V3 detecting bot-generated content on Twitter & Bluesky. 85% accuracy · 0.79 F1.',
        techs: ['JavaScript', 'Transformers'],
        href: '/projects/urabot',
    },
    {
        tag: 'Discord · Python',
        title: 'MTG Ranking Bot',
        desc: 'Tracks Commander match history, placements, and player rankings with a persistent SQLite backend.',
        techs: ['Python', 'SQLite', 'Docker'],
        href: '/projects/mtg-bot',
    },

];


function ProjectCard({ tag, title, desc, techs, href }) {
    return (
        <Link to={href} className="project-card">
            <span className="project-tag">{tag}</span>
            <h3 className="project-title">{title}</h3>
            <p className="project-desc">{desc}</p>
            <div className="project-techs">
                {techs.map(t => <span className="tech-pill" key={t}>{t}</span>)}
            </div>
        </Link>
    );
}


function Home() {
    const heroRef = useRef();

    useEffect(() => {
        const handleScroll = () => {
            if (heroRef.current) {
                heroRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <Layout pageIndex={0}>

            {/* ── HERO ─────────────────────────────────────────── */}
            <div className="hero-outer noise">
                <div className="hero-inner" ref={heroRef}>


                    <img
                        src='/images/hero.webp'
                        alt="Michael Reidy"
                        className="hero-photo"
                        fetchpriority="high"
                        decoding="async"
                    />

                    <div className="hero-text">
                        <p className="hero-leadup">Hi, I'm</p>
                        <h1 className="hero-name">Michael Reidy</h1>
                        <p className="hero-eyebrow">Software Engineer</p>

                        <p className="hero-bio">
                            I build full-stack web apps and applied ML systems, from research
                            prototypes to tools people actually use. Python, React, and Java
                            are my daily drivers — I'm always chasing the next interesting problem.
                        </p>

                        <div className="hero-links">
                            <Link to="/about" className="hero-cta">
                                Learn More →
                            </Link>
                            {/* <Link to="/about" className="hero-cta">
                                Learn More →
                            </Link> */}
                            <a href="https://github.com/notred27" className="hero-icon-link" aria-label="GitHub">
                                <img src={github} alt="" className="hero-icon-img" />
                            </a>
                            <a href="https://www.linkedin.com/in/michael-p-reidy/" className="hero-icon-link" aria-label="LinkedIn">
                                <img src={linkedin} alt="" className="hero-icon-img" />
                            </a>
                            <a href="https://orcid.org/0009-0002-6850-032X" className="hero-icon-link" aria-label="ORCID">
                                <img src={orcid} alt="" className="hero-icon-img" />
                            </a>
                            <a href={resumeFile} className="hero-icon-link" aria-label="Resume">
                                <ion-icon name="document-text-outline" style={{ fontSize: '24px', color: 'white' }} />
                            </a>

                        </div>
                    </div>


                </div>
            </div>


            {/* ── PASSIONS ─────────────────────────────────────── */}
            <section className="home-section">
                <p className="section-eyebrow">What drives me</p>
                <h2 className="section-title">Areas I'm passionate about</h2>

                <div className="passion-grid">
                    <InfoCard
                        title="Machine Learning"
                        desc="AIGC detection, image classifiers, and IEEE publications."
                        linkText="Explore projects"
                        linkDir="/projects"
                        bg="gradient-purple"
                        image={neuralNetIcon}
                    />
                    <InfoCard
                        title="Game Design"
                        desc="4x first-place hackathon projects and more."
                        linkText="Explore games"
                        linkDir="/projects#games"
                        bg="gradient-green"
                        image={gameControllerIcon}
                    />
                    <InfoCard
                        title="Web Development"
                        desc="Full-stack apps, PWAs, and real-time tools."
                        linkText="Explore websites"
                        linkDir="/projects#websites"
                        bg="gradient-lime"
                        image={browserIcon}
                    />
                    <InfoCard
                        title="Computational Complexity"
                        desc="Electoral control and P vs NP critiques."
                        linkText="Explore papers"
                        linkDir="/papers"
                        bg="gradient-blue"
                        image={complexityHierarchyIcon}
                    />
                </div>
            </section>

            <hr />


            {/* ── LATEST PROJECTS ──────────────────────────────── */}
            <section className="home-section">
                <p className="section-eyebrow">Selected work</p>
                <h2 className="section-title">Featured projects</h2>

                <div className="project-grid">
                    {LATEST_PROJECTS.map(p => <ProjectCard key={p.title} {...p} />)}
                </div>

                <div className="section-cta-row">
                    <Link to="/projects" className="outline-btn">
                        View all projects →
                    </Link>
                </div>
            </section>


            <hr />

            {/* ── CONTACT BAND ─────────────────────────────────── */}
            <section className="contact-band noise">
                <div className="contact-band-text">
                    <h2 className="contact-band-title">Let's build something together.</h2>
                    <p className="contact-band-sub">
                        Open to new job opportunities, collaborations, and interesting projects!
                    </p>
                    <br />
                    <Link to="/contact" className="contact-band-btn">
                        Get in touch →
                    </Link>
                </div>

            </section>


        </Layout>
    );
}

export default Home;