import { Link } from 'react-router-dom';

import { FEATURED_PROJECTS } from '../pages/projects/projectList.js';

import './FeaturedProjects.css';
import SkeletonImg from './SkeletonImg.jsx';
import Icon from './Icon.jsx';

function FeaturedProject({ slug, tag, title, image, imageAlt, desc, techs, github, live, liveLabel = 'Live demo', linkState }) {
    const href = `/projects/${slug}`;

    return (
        <article className="project-card">
            {/* The title below links to the same page, so keyboard users skip this one */}
            <Link to={href} state={linkState} className="project-image" tabIndex={-1}>
                <SkeletonImg src={image} alt={imageAlt} width="800" height="600" loading="lazy" />
            </Link>
            <span className="meta">{tag}</span>
            <h3 className="project-title"><Link to={href} state={linkState}>{title}</Link></h3>
            <p className="project-desc">{desc}</p>
            <div className="tag-list">
                {techs.map(t => <span className="tech-pill" key={t}>{t}</span>)}
            </div>

            <div className="project-card-actions">
                <Link to={href} state={linkState} className="project-link">
                    Details
                    <Icon name="arrow-forward-outline" />
                </Link>
                {live && (
                    <a href={live} target="_blank" rel="noopener noreferrer" className="project-link">
                        <Icon name="open-outline" />
                        {liveLabel}
                    </a>
                )}
                {github && (
                    <a href={github} target="_blank" rel="noopener noreferrer" className="project-link">
                        <Icon name="logo-github" />
                        GitHub
                    </a>
                )}
            </div>
        </article>
    );
}


function FeaturedProjects({ linkState }) {
    return (
        <div className="project-grid">
            {FEATURED_PROJECTS.map(p => <FeaturedProject key={p.slug} {...p} linkState={linkState} />)}
        </div>
    );
}

export default FeaturedProjects;
