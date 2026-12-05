import { Link } from 'react-router-dom';

import Layout from '../../components/Layout.js';
import LazyImg from '../../components/LazyImg.js';

import ExperienceSnapshot from './ExperienceSnapshot.js';

import pbkLogo from '../../assets/logos/pbk.avif';
import urLogo from '../../assets/logos/ur.jfif';
import melLogo from '../../assets/logos/mel.png';

import trisImg from '../../assets/projectPreview/tris-logo.png';
import turingImg from '../../assets/projectPreview/tt.png';
import pressureImg from '../../assets/projectPreview/under-pressure.gif';
import flameImg from '../../assets/projectPreview/flame-gif.gif';
import revolutionImg from '../../assets/thumbs/revolution.webp';
import outOfSignalImg from '../../assets/thumbs/out-of-signal.webp';

import './about.css';


function About() {
    return (
        <Layout pageIndex={1}>

            {/* ── INTRO ──────────────────────────────────────────── */}
            <div className="about-hero page-hero">
                <div className="about-page-header">
                    <div>
                        <h1 className="page-title">About Michael</h1>
                        <p className="page-sub">New York, NY</p>
                    </div>
                    <LazyImg imageKey="bench" className="about-hero-photo" alt="Me sitting on a bench" />
                </div>
            </div>


            <section className="section">
                <h2 className="section-title">The short version</h2>
                <p className="body-text">
                    I'm a software engineer at <strong>Fora Travel</strong> in New York, where I build full-stack
                    websites and internal tooling.
                </p>
                <p className="body-text">
                    I got into computer science as a kid, through video games and LEGO robotics. At the University of
                    Rochester I followed that into research: spotting AI-generated images from the traces camera sensors
                    leave behind, and working out how hard it is to rig an election.
                </p>
                <p className="body-text">
                    I still love making things people can play with. I lead development at <strong>Waffle Works Games</strong>,
                    and I started <Link className="text-link" to="/projects/rifting-wrapped">Rifting Wrapped</Link> as a
                    side project for friends. It spread through local shares and has passed <strong>6.2k sign-ups</strong>.
                </p>
            </section>


            {/* ── EXPERIENCE ─────────────────────────────────────── */}
            <ExperienceSnapshot />


            {/* ── EDUCATION ──────────────────────────────────────── */}
            <section className="section">
                <h2 className="section-title">Education</h2>
                <p className="body-text">
                    My research covered detecting AI-generated images, with a first-author paper at IEEE BigData 2023, and
                    electoral control through an NSF REU, where I co-authored three peer-reviewed critiques.{' '}
                    <Link className="text-link" to="/papers">Read my publications</Link>
                </p>

                <div className="education-card">
                    <div className="education-card-logo">
                        <img src={melLogo} alt="Hajim School of Engineering logo" className="education-logo" />
                    </div>

                    <div className="education-card-body">
                        <div className="education-header">
                            <div>
                                <h3 className="education-school">University of Rochester — Hajim School of Engineering</h3>
                                <p className="education-degree">B.S. in Computer Science · Mathematics Minor</p>
                                <p className="education-meta">Cum Laude, High Distinction · GPA 3.87 / 4.0</p>
                            </div>



                        </div>


                        <div className="award-list">
                            {[
                                {
                                    logo: pbkLogo,
                                    alt: 'Phi Beta Kappa logo',
                                    title: 'Phi Beta Kappa',
                                    desc: "Elected as one of the University of Rochester's top 2025 graduates",
                                },
                                {
                                    logo: urLogo,
                                    alt: 'UR logo',
                                    title: 'Excellence in Undergraduate Research Award',
                                    desc: 'For research publications and conference presentations',
                                },
                                {
                                    logo: urLogo,
                                    alt: 'UR logo',
                                    title: 'Undergraduate Research Grant',
                                    desc: 'Funded publication of my IEEE paper on detecting AI-generated images',
                                },
                                {
                                    logo: urLogo,
                                    alt: 'UR logo',
                                    title: 'Xerox Technology Scholarship',
                                    desc: 'For excellence and passion in computer science and information technology',
                                },
                                {
                                    logo: urLogo,
                                    alt: 'UR logo',
                                    title: "Dean's List",
                                    desc: 'All eight semesters',
                                },
                            ].map(award => (
                                <div className="award-item" key={award.title}>
                                    <img loading="lazy" src={award.logo} alt={award.alt} className="award-logo" />
                                    <div>
                                        <strong className="award-title">{award.title}</strong>
                                        <p className="award-desc">{award.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>


            {/* ── HACKATHONS ─────────────────────────────────────── */}
            <section className="section">
                <h2 className="section-title">Hackathons and game jams</h2>
                <p className="body-text">
                    I build games against the clock with friends, with four first-place finishes so far.
                </p>

                <div className="game-grid">
                    {[
                        { href: '/projects/two-tris', img: trisImg, alt: '2-Tris', event: "DandyHacks '22", name: '2-Tris', awards: ['1st Place — Entertainment Track', 'Best UI/UX'] },
                        { href: '/projects/turing-trouble', img: turingImg, alt: 'Turing Trouble', event: "DandyHacks '23", name: 'Turing Trouble', awards: ['1st Place — Entertainment Track'] },
                        { href: '/projects/under-pressure', img: pressureImg, alt: 'Under Pressure', event: "DandyHacks '24", name: 'Under Pressure', awards: ['1st Place — Entertainment Track', '1st Place Overall'] },
                        { href: '/projects/flames-legacy', img: flameImg, alt: "Flame's Legacy", event: "Excalibur '25", name: "Flame's Legacy", awards: ['1st Place Overall'] },
                        { href: '/projects/revolution', img: revolutionImg, alt: 'Revolution', event: "GMTK Game Jam '26", name: 'Revolution', role: 'Lead programmer' },
                        { href: '/projects/out-of-signal', img: outOfSignalImg, alt: 'Out of Signal', event: "thatgamejam '26", name: 'Out of Signal', role: 'Lead programmer' },
                    ].map(g => (
                        <Link to={g.href} className="game-card" key={g.name}>
                            <img loading="lazy" src={g.img} alt={g.alt} className="game-card-img" />
                            <div className="game-card-body">
                                <span className="meta">{g.event}</span>
                                <h3 className="game-card-title">{g.name}</h3>
                                {g.awards ? (
                                    <ul className="game-card-awards">
                                        {g.awards.map(a => <li key={a}><ion-icon name="trophy-outline" />{a}</li>)}
                                    </ul>
                                ) : (
                                    <p className="game-card-role">{g.role}</p>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="photo-row photo-row--team">
                    <figure className="photo-figure">
                        <LazyImg imageKey="hackathon" className="photo-img" alt="DandyHacks 2022 team showing 2-Tris"
                            isBackgroundFilled={true}
                        />
                        <figcaption className="photo-caption">DandyHacks 2022 — 2-Tris</figcaption>
                    </figure>
                    <figure className="photo-figure">
                        <LazyImg imageKey="xcal" className="photo-img" alt="Excalibur Game Jam Team"
                            isBackgroundFilled={true}
                        />
                        <figcaption className="photo-caption">Excalibur Game Jam 2025 — Flame's Legacy</figcaption>
                    </figure>
                </div>
            </section>





            {/* ── OUTSIDE THE CLASSROOM ────────────────────────────── */}
            <section className="section">
                <h2 className="section-title">Life outside of code</h2>
                <p className="body-text">
                    At Rochester I was part of the <strong>Music Interest Floor</strong> and the{' '}
                    <strong>Rochester Design Hub</strong>, two communities that shaped how I think about creativity and
                    collaboration. I'm also an <strong>Eagle Scout</strong>.
                </p>

                <dl className="interests">
                    <div>
                        <dt>Listening to</dt>
                        <dd>Nujabes, Clark Rainbow, Malcolm Todd, Een Glish, Radiohead and Steely Dan</dd>
                    </div>
                    <div>
                        <dt>Favorite reads</dt>
                        <dd>Jeff VanderMeer's Southern Reach series, starting with <cite>Annihilation</cite>, and Frank Herbert's <cite>Dune</cite> series</dd>
                    </div>
                    <div>
                        <dt>Reading now</dt>
                        <dd>Isaac Asimov's <cite>Foundation</cite> series and William Gibson's <cite>Neuromancer</cite> books</dd>
                    </div>
                    <div>
                        <dt>Making</dt>
                        <dd>Sketches, 3D models and UI layouts</dd>
                    </div>
                </dl>

                <div className="photo-row photo-row--square">
                    <figure className="photo-figure">
                        <LazyImg imageKey="people"
                            className="photo-img"
                            isBackgroundFilled={true}
                            alt="Friends and me in the snow"
                        />
                        <figcaption className="photo-caption">With friends in the snow</figcaption>
                    </figure>
                    <figure className="photo-figure">
                        <LazyImg imageKey="people2"
                            className="photo-img"
                            isBackgroundFilled={true}
                            alt="Music Interest Floor formal"
                        />
                        <figcaption className="photo-caption">Music Interest Floor formal</figcaption>
                    </figure>
                    <figure className="photo-figure">
                        <LazyImg imageKey="out"
                            className="photo-img"
                            isBackgroundFilled={true}
                            alt="3D render I made"
                        />
                        <figcaption className="photo-caption">A 3D render I made</figcaption>
                    </figure>
                </div>
            </section>



            

            {/* ── CONTACT ────────────────────────────────────────── */}
            <section className="section">
                <h2 className="section-title">Work with me</h2>
                <p className="body-text">
                    I'm glad to hear from recruiters, collaborators and clients. Tell me about a role, a website or tool
                    you need built, or a game you want to make.
                </p>
                <div className="about-actions">
                    <Link to="/contact" className="btn btn-primary">Get in touch</Link>
                    <Link to="/projects" className="btn">See my projects</Link>
                </div>
            </section>

        </Layout>
    );
}

export default About;