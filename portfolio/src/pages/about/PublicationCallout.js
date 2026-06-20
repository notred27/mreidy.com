import { Link } from 'react-router-dom';
import './publication-callout.css';

const FEATURED_PUBLICATION = {
    title: 'Investigating the Effectiveness of Deep Learning and CFA Interpolation Based Classifiers on Identifying AIGC',
    authors: 'Michael Reidy, Henry Mallon, Jiebo Luo',
    venue: 'IEEE International Conference on Big Data 2023',
    summary: 'Novel CFA-based classifiers for AI-generated image detection. Fine-tuned 3 CNNs achieving 81.3% accuracy on 2,800 images — outperforming human benchmarks.',
    ieeeHref: 'https://ieeexplore.ieee.org/document/10386096',
    localHref: '/papers/identifying-aigc-with-cfa',
};

function PublicationCallout() {
    return (
        <section className="about-section">
            <p className="section-eyebrow">Published research</p>
            <h2 className="section-title">Featured publication</h2>

            <div className="pub-card">
                <div className="pub-badge">IEEE BigData 2023</div>

                <h3 className="pub-title">{FEATURED_PUBLICATION.title}</h3>
                <p className="pub-authors">{FEATURED_PUBLICATION.authors}</p>
                <p className="pub-summary">{FEATURED_PUBLICATION.summary}</p>

                <div className="pub-actions">
                    <a
                        href={FEATURED_PUBLICATION.ieeeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pub-btn-primary"
                    >
                        Read on IEEE →
                    </a>
                    <Link to={FEATURED_PUBLICATION.localHref} className="pub-btn-secondary">
                        Project details
                    </Link>
                </div>
            </div>

            <div className="section-cta-row">
                <Link to="/papers" className="outline-btn">
                    View all papers →
                </Link>
            </div>
        </section>
    );
}

export default PublicationCallout;