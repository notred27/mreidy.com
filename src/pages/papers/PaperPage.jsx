import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';

import Layout from '../../components/Layout.jsx';
import SkeletonImg from '../../components/SkeletonImg.jsx';
import Icon from '../../components/Icon.jsx';
import ErrorPage from '../errors/ErrorPage.jsx';
import CaseStudy from '../projects/CaseStudy.jsx';
import PaperAuthors from './PaperAuthors.jsx';

import { PAPER_PAGES, thumbFor, venueOf } from './paperList.js';

import '../projects/ProjectPage.css';
import './Paper.css';

function PaperPage() {
    const { slug } = useParams();
    const navigate = useNavigate();
    // How many history entries back the publications list is, if the visitor came from it
    const listDepth = useLocation().state?.listDepth;
    const pagerState = listDepth ? { listDepth: listDepth + 1 } : undefined;
    const idx = PAPER_PAGES.findIndex(p => p.slug === slug);
    const paper = PAPER_PAGES[idx];

    if (!paper) return <ErrorPage />;

    // Go back through history when possible, which keeps the list's scroll position
    const handleBack = e => {
        if (!listDepth || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(-listDepth);
    };

    const venue = venueOf(paper);
    const prev = PAPER_PAGES[idx - 1] ?? null;
    const next = PAPER_PAGES[idx + 1] ?? null;

    return (
        <Layout pageIndex={4} title={paper.title}>
            <div className="wrap pp-outer">

                <header className="pp-header">
                    <Link to="/papers" className="pp-back-link" onClick={handleBack}>
                        <Icon name="arrow-back-outline" />
                        Back to publications
                    </Link>
                    <h1 className="page-title paper-title">{paper.title}</h1>
                    <p className="paper-byline"><PaperAuthors authors={paper.authors} /></p>
                    <p className="meta">{venue ? `Published on ${venue}` : 'In progress'}</p>
                </header>

                <div className="pp-body">
                    <div className="pp-main">
                        {/* A case study says more than the summary points, so it replaces them */}
                        {paper.caseStudy ? (
                            <CaseStudy {...paper.caseStudy} />
                        ) : (
                            <section className="pp-section">
                                <h2 className="pp-label">Overview</h2>
                                <ul className="pp-highlights paper-points">
                                    {paper.description.map(d => (
                                        <li key={d} className="pp-highlight-item">{d}</li>
                                    ))}
                                </ul>
                            </section>
                        )}
                    </div>

                    <aside className="pp-sidebar">
                        <SkeletonImg
                            key={paper.slug}
                            className="paper-page-thumb"
                            alt=""
                            src={thumbFor(paper)}
                            width="320"
                            height="414"
                        />

                        <div className="pp-sidebar-block">
                            <p className="pp-sidebar-label">Links</p>
                            <div className="pp-link-stack">
                                {paper.link ? (
                                    <a href={paper.link} target="_blank" rel="noopener noreferrer" className="pp-link-btn pp-link-live">
                                        <Icon name="open-outline" />
                                        Read on {venue}
                                    </a>
                                ) : (
                                    <span className="pp-no-links">No public link yet</span>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>

                <div className="pp-pagination">
                    {prev ? (
                        <Link to={`/papers/${prev.slug}`} state={pagerState} className="pp-page-link pp-page-prev">
                            <span className="pp-page-dir">Previous</span>
                            <span className="pp-page-name">{prev.title}</span>
                        </Link>
                    ) : <div />}
                    {next ? (
                        <Link to={`/papers/${next.slug}`} state={pagerState} className="pp-page-link pp-page-next">
                            <span className="pp-page-dir">Next</span>
                            <span className="pp-page-name">{next.title}</span>
                        </Link>
                    ) : <div />}
                </div>

            </div>
        </Layout>
    );
}

export default PaperPage;
