import { Link } from 'react-router-dom';

import Layout from '../../components/Layout.jsx';
import HeroBlobs from '../../components/HeroBlobs.jsx';
import SocialLinks from '../../components/SocialLinks.jsx';
import FeaturedProjects from '../../components/FeaturedProjects.jsx';
import InfoCard from './InfoCard.jsx';
import MosaicPortrait from './MosaicPortrait.jsx';
import MosaicPhoto from './MosaicPhoto.jsx';

import introPhoto from '../../assets/images/webP/galla.webp';
import hackathonPhoto from '../../assets/images/webP/hackathon.webp';

import neuralNetIcon from '../../assets/icons/neural-net.svg';
import gameControllerIcon from '../../assets/icons/game-controller.svg';
import browserIcon from '../../assets/icons/browser.svg';
import complexityHierarchyIcon from '../../assets/icons/complexity-hierarchy.svg';

import './home.css';
import Icon from '../../components/Icon.jsx';


function Home() {
    return (
        <Layout pageIndex={0}>

            {/* ── HERO ─────────────────────────────────────────── */}
            <div className="hero">
                <HeroBlobs />
                <div className="wrap hero-inner">
                    <div className="hero-text">
                        <h1 className="hero-name">Michael Reidy</h1>
                        <p className="hero-sub">Software engineer at Fora Travel. I also make games with Waffle Works and research how to spot AI-generated images.</p>

                        <dl className="hero-stats">
                            <div><dt>IEEE BigData paper</dt><dd>1st author</dd></div>
                            <div><dt>Hackathon wins</dt><dd>4</dd></div>
                            <div><dt>App sign-ups</dt><dd>6.2k+</dd></div>
                        </dl>

                        <SocialLinks withRiftingWrapped withResume />
                    </div>

                    <div className="portrait">
                        <div className="portrait-box">
                            <img src="/images/hero-1200.webp" alt="Michael Reidy" className="portrait-img" fetchpriority="high" />
                        </div>
                    </div>
                </div>
            </div>

            <section className="section intro-grid">
                <div>
                    <h2 className="section-title">From research to working software</h2>
                    <p className="body-text">
                        At <strong>Fora Travel</strong>, I work on full-stack development and applied ML. At <strong>Waffle Works Games</strong>, I build interactive stories in Godot and Unreal Engine.
                    </p>
                    <p className="body-text">
                        I studied computer science at the <strong>University of Rochester</strong> (Phi Beta Kappa, 3.87 GPA). There I published AI-image detection research at{' '}
                        <strong>IEEE BigData</strong> and proved complexity results in computational social choice through an <strong>NSF REU</strong>. That research led to <Link className="text-link" to="/projects/aigc">image classifiers</Link> and <Link className="text-link" to="/projects/urabot">URaBOT</Link>, a bot-text detector.
                    </p>
                    <p className="body-text">
                        Off the clock, I build apps and games with friends. One of them, <a className="text-link" href="https://www.riftingwrapped.com/">Rifting Wrapped</a>, turns your League of Legends history into stats and trends.
                    </p>
                    <Link to="/about" className="btn">More about me</Link>
                </div>

                <div className="intro-image">
                    <MosaicPortrait src={introPhoto} alt="Michael Reidy" />
                </div>
            </section>


            {/* ── PASSIONS ─────────────────────────────────────── */}
            <section className="section">
                <h2 className="section-title">What I work on</h2>

                <div className="passion-grid">
                    <InfoCard
                        title="Machine learning"
                        desc="Detecting AI-generated images and bot-written text"
                        linkText="Explore projects"
                        linkDir="/projects"
                        image={neuralNetIcon}
                    />
                    <InfoCard
                        title="Game design"
                        desc="Narrative games and four first-place hackathon wins"
                        linkText="Explore games"
                        linkDir="/projects#games"
                        image={gameControllerIcon}
                    />
                    <InfoCard
                        title="Web development"
                        desc="Full-stack apps, PWAs and real-time tools"
                        linkText="Explore websites"
                        linkDir="/projects#websites"
                        image={browserIcon}
                    />
                    <InfoCard
                        title="Computational complexity"
                        desc="How hard is it to rig an election? Plus critiques of P vs NP proofs"
                        linkText="Explore papers"
                        linkDir="/papers"
                        image={complexityHierarchyIcon}
                    />
                </div>
            </section>


            {/* ── LATEST PROJECTS ──────────────────────────────── */}
            <section className="section">
                <h2 className="section-title">Featured projects</h2>

                <FeaturedProjects />
            </section>


            {/* ── CONTACT BAND ─────────────────────────────────── */}
            <section className="wrap contact-band">
                <div className="contact-band-text">
                    <h2 className="contact-band-title">Let's build something together</h2>
                    <p className="contact-band-sub">Open to research collaborations, side projects and good conversations</p>
                    <Link to="/contact" className="btn btn-primary contact-band-btn">
                        Get in touch
                        <Icon name="arrow-forward-outline" />
                    </Link>
                </div>
                <MosaicPhoto
                    src={hackathonPhoto}
                    alt="Me and three teammates showing our hackathon game, drawn as a camera sensor mosaic"
                    className="contact-band-photo"
                />
            </section>

        </Layout>
    );
}

export default Home;