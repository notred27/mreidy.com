import { Link } from 'react-router-dom';

import Layout from '../../components/Layout.js';
import InfoCard from '../home/InfoCard.js';
import LazyImg from '../../components/LazyImg.js';

import ExperienceSnapshot from './ExperienceSnapshot.js';

import pbkLogo from '../../assets/logos/pbk.avif';
import urLogo from '../../assets/logos/ur.jfif';
import melLogo from '../../assets/logos/mel.png';

import trisImg from '../../assets/projectPreview/tris-logo.png';
import turingImg from '../../assets/projectPreview/tt.png';
import pressureImg from '../../assets/projectPreview/under-pressure.gif';
import flameImg from '../../assets/projectPreview/flame-gif.gif';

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
                    I'm a full-time software engineer at <strong>Fora Travel</strong> and a member of the game company{' '}
                    <strong>Waffle Works Games</strong>, with a focus on <strong>full-stack development</strong> and{' '}
                    <strong>applied ML</strong>. I spent most of college doing both AI image
                    detection research (published at <strong>IEEE BigData 2023</strong>) and
                    proving complexity results in computational social choice through an NSF REU. On the side I
                    build tools, apps, and games with my friends, one of which has <strong>over 6.2k sign-ups</strong>.
                </p>
            </section>


            {/* ── EDUCATION ──────────────────────────────────────── */}
            <section className="section">
                <h2 className="section-title">Education</h2>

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


                        <div>
                            {[
                                {
                                    logo: pbkLogo,
                                    alt: 'Phi Beta Kappa logo',
                                    title: 'Phi Beta Kappa',
                                    desc: "America's most prestigious honor society — awarded as one of UR's top 2025 graduates.",
                                },
                                {
                                    logo: urLogo,
                                    alt: 'UR logo',
                                    title: 'Excellence in Undergraduate Research Award',
                                    desc: 'Awarded for significant research achievements including publications and conference presentations.',
                                },
                                {
                                    logo: urLogo,
                                    alt: 'UR logo',
                                    title: 'Undergraduate Research Grant',
                                    desc: 'Funded the publication of an IEEE paper on deep learning for AI content detection.',
                                },
                                {
                                    logo: urLogo,
                                    alt: 'UR logo',
                                    title: 'Xerox Technology Scholarship',
                                    desc: 'Awarded for excellence and passion in information technology and computer science.',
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



               {/* ── EXPERIENCE ─────────────────────────────────────── */}
            <ExperienceSnapshot />

            {/* ── HACKATHONS ─────────────────────────────────────── */}
            <section className="section">
                <h2 className="section-title">Games I've built</h2>
                <p className="body-text">
                    I regularly competed in hackathons with friends, racking up four first-place finishes.
                </p>

                <div className="game-grid">
                    {[
                        { href: '/projects/two-tris', img: trisImg, alt: '2-Tris', event: "Dandyhacks '22", name: '2-Tris', awards: ['1st Place — Entertainment Track', 'Best UI/UX'] },
                        { href: '/projects/turing-trouble', img: turingImg, alt: 'Turing Trouble', event: "Dandyhacks '23", name: 'Turing Trouble', awards: ['1st Place — Entertainment Track'] },
                        { href: '/projects/under-pressure', img: pressureImg, alt: 'Under Pressure', event: "Dandyhacks '24", name: 'Under Pressure', awards: ['1st Place — Entertainment Track', '1st Place Overall'] },
                        { href: '/projects/flames-legacy', img: flameImg, alt: "Flame's Legacy", event: "Excalibur '25", name: "Flame's Legacy", awards: ['1st Place Overall'] },
                    ].map(g => (
                        <Link to={g.href} className="game-card" key={g.name}>
                            <img loading="lazy" src={g.img} alt={g.alt} className="game-card-img" />
                            <div className="game-card-body">
                                <span className="meta">{g.event}</span>
                                <h3 className="game-card-title">{g.name}</h3>
                                <ul className="game-card-awards">
                                    {g.awards.map(a => <li key={a}><ion-icon name="trophy-outline" />{a}</li>)}
                                </ul>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="photo-row">
                    <figure className="photo-figure">
                        <LazyImg imageKey="hackathon" className="photo-img" alt="Dandyhacks 2023 Team"
                            isBackgroundFilled={true}
                        />
                        <figcaption className="photo-caption">Dandyhacks 2023 — Turing Trouble</figcaption>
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
                    I was part of the <strong>Music Interest Floor</strong> and the{' '}
                    <strong>Rochester Design Hub</strong> — two communities that shaped
                    how I think about creativity and collaboration. Outside of that, I'm usually:
                </p>

                <ul className="hobbies-list">
                    <li>Listening to music — especially Jazz &amp; Indie Pop</li>
                    <li>Reading sci-fi books</li>
                    <li>Creating art: sketches, 3D models, UI layouts</li>
                    <li>Building side projects for my friends and I to use</li>
                </ul>

                <div className="photo-row">
                    <figure className="photo-figure">
                        <LazyImg imageKey="people"
                            className="photo-img"
                            isBackgroundFilled={true}
                            alt="Friends and I in the snow"
                        />
                    </figure>
                    <figure className="photo-figure">
                        <LazyImg imageKey="people2"
                            className="photo-img"
                            isBackgroundFilled={true}
                            alt="Music Interest floor formal"
                        />
                    </figure>
                    <figure className="photo-figure">
                        <LazyImg imageKey="out"
                            className="photo-img"
                            isBackgroundFilled={true}
                            alt="3D render I made"
                        />
                    </figure>
                </div>
            </section>



            

            {/* ── CTA CARDS ──────────────────────────────────────── */}
            <section className="section">
                <h2 className="section-title">What I've made</h2>

                <div className="passion-grid">
                    <InfoCard
                        title="Projects"
                        desc="Practical AI systems, games, tools, and more"
                        linkText="Explore projects"
                        linkDir="/projects"
                    />
                    <InfoCard
                        title="Publications"
                        desc="AI detection, computational social choice, and critiques"
                        linkText="Explore papers"
                        linkDir="/papers"
                    />
                </div>
            </section>

        </Layout>
    );
}

export default About;