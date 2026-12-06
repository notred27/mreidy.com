import Layout from '../../components/Layout.jsx';
import SkeletonImg from '../../components/SkeletonImg.jsx';
import { Link } from 'react-router-dom';
import PaperAuthors from './PaperAuthors.jsx';
import { PaperData } from './data';
import { thumbFor, isPublished, hasPage } from './paperList.js';

import './Paper.css'

import ieee from '../../assets/logos/ieee.png';
import arxiv from '../../assets/logos/arxiv.png';

// Tells a paper's page how far back this list is
const FROM_LIST = { listDepth: 1 };


function Papers() {

    function makePaper(paper) {
        const { slug, title, authors, link, location } = paper;
        return (
            <div className="Paper" key={slug}>
                <SkeletonImg
                    className='PaperImg'
                    alt=''
                    src={thumbFor(paper)}
                    width="320"
                    height="414"
                    loading="lazy"
                />

                <div className='PaperInfo'>
                    <h3>{title}</h3>

                    <p className="paper-authors"><PaperAuthors authors={authors} /></p>

                    <div className='paperBtnContainer'>
                        {hasPage(paper) && (
                            <Link className='learnMoreBtn' to={`/papers/${slug}`} state={FROM_LIST} aria-label={`Details: ${title}`}>
                                Details
                            </Link>
                        )}
                        <a className='learnMoreBtn' href={link} target="_blank" rel="noopener noreferrer">
                            Read at <img src={location === "ieee" ? ieee : arxiv} alt={location === "ieee" ? 'IEEE' : 'arXiv'} style={{ height: '11px' }} />
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    // The first four entries are deep-learning work, the rest COMSOC
    const deepLearning = PaperData.slice(0, 4).filter(isPublished);
    const comsoc = PaperData.slice(4).filter(isPublished);
    const inProgress = PaperData.filter(p => !isPublished(p));

    const published = deepLearning.length + comsoc.length;

    return (
        <Layout pageIndex={4}>

            <div className="papers-hero page-hero">
                <div>
                    <h1 className="page-title">Publications</h1>
                    <p className="page-sub">{published} published and {inProgress.length} in progress, across AI-generated content detection and computational social choice</p>
                </div>
            </div>

            <div className='wrap'>

            {/* ── Deep Learning Section ── */}
            <div className='paperSectionContainer'>
                <h2 className="section-title">Deep-learning research</h2>

                <div className='paperGrid'>
                    {deepLearning.map(makePaper)}
                </div>

                <div className='paperSubsection'>
                    <p>
                        My primary academic research focuses on identifying <strong>AI-generated content (AIGC) detection</strong>. To realize this, I have:
                    </p>
                    <ul>
                        <li>
                            Developed novel techniques to identify AIGC images by detecting the camera-based artifacts that are typically present in genuine photos.
                        </li>
                        <li>
                            Published and presented this work at the <strong>2023 IEEE International Conference on Big Data</strong>.
                        </li>
                        <li>
                            Built practical tools such as a <strong>social media bot detector</strong> that uses a fine-tuned transformer encoder to evaluate how likely a piece of text was produced by a bot.
                        </li>
                    </ul>
                </div>

            </div>


            {/* ── COMSOC Section ── */}
            <div className='paperSectionContainer'>
                <h2 className="section-title">COMSOC research</h2>

                <div className='paperGrid'>
                    {comsoc.map(makePaper)}
                </div>

                <div className='paperSubsection'>
                    <p>
                        I also specialize in <strong>computational social choice (COMSOC)</strong>, with a focus on the complexity of manipulating election systems. My work includes:
                    </p>
                    <ul>
                        <li>
                            Analyzing control strategies such as <em>adding, deleting, or partitioning</em> candidates or voters to determine their impact on election outcomes.
                        </li>
                        <li>
                            Studying whether it's <strong>computationally feasible</strong> for a chair to rig an election by designing polynomial-time algorithms for manipulation and proving NP-completeness to show resistance to control.
                        </li>
                        <li>
                            Publishing critical evaluations of proposed solutions to the <strong>P vs. NP</strong> problem that assess the validity of proposed proofs and formally refute flawed arguments.
                        </li>
                    </ul>
                </div>

            </div>


            {/* ── In progress ── */}
            <div className='paperSectionContainer'>
                <h2 className="section-title">In progress</h2>
                <ul className='progressList'>
                    {inProgress.map(p => (
                        <li key={p.slug}>
                            <h3>
                                {hasPage(p)
                                    ? <Link to={`/papers/${p.slug}`} state={FROM_LIST}>{p.title}</Link>
                                    : p.title}
                            </h3>
                            <p><PaperAuthors authors={p.authors} /></p>
                        </li>
                    ))}
                </ul>
            </div>

            </div>


        </Layout>
    );
}

export default Papers;