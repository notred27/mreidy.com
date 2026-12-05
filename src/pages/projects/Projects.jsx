import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";

import { ALL_PROJECTS, CATEGORIES } from './projectList.js';
import Layout from '../../components/Layout.jsx';
import FeaturedProjects from '../../components/FeaturedProjects.jsx';
import SkeletonImg from '../../components/SkeletonImg.jsx';

import "./Projects.css";
import Icon from '../../components/Icon.jsx';

// ── TAG FILTERING ─────────────────────────────────────────────

const COMMON_TAG_COUNT = 10;

function countTags() {
    const counts = new Map();
    ALL_PROJECTS.forEach(p =>
        p.tags.forEach(t => counts.set(t, (counts.get(t) ?? 0) + 1))
    );
    return counts;
}

const TAG_COUNTS = countTags();
const ALL_TAGS = [...TAG_COUNTS.keys()].sort();
// The most used tags, shown before "More"
const COMMON_TAGS = new Set(
    [...ALL_TAGS].sort((a, b) => TAG_COUNTS.get(b) - TAG_COUNTS.get(a)).slice(0, COMMON_TAG_COUNT)
);

function filterAndSort(projects, selectedTags) {
    if (selectedTags.length === 0) return projects;
    return projects
        .filter(p => selectedTags.some(t => p.tags.includes(t)))
        .sort((a, b) => {
            const aM = a.tags.filter(t => selectedTags.includes(t)).length;
            const bM = b.tags.filter(t => selectedTags.includes(t)).length;
            return bM - aM || b.year - a.year;
        });
}

// ── PROJECT ROW ───────────────────────────────────────────────

// Lets the detail page's "Back to projects" return through history
const FROM_LIST = { listDepth: 1 };

function ProjectRow({ path, title, image, thumb = image, summary, year, github, live, liveLabel = 'Live demo', matches }) {
    return (
        <li className="proj-row">
            <span className="proj-row-year meta">{year}</span>
            {/* Decorative: the title beside it already names the project */}
            <SkeletonImg src={thumb} alt="" className="proj-row-thumb" loading="lazy" />
            <div className="proj-row-main">
                {/* The title link stretches over the whole row */}
                <h3 className="proj-row-title">
                    <Link to={`/projects/${path}`} state={FROM_LIST} className="proj-row-link">{title}</Link>
                </h3>
                <p className="proj-row-summary">{summary}</p>
                {matches && (
                    <div className="tag-list proj-row-tags">
                        {matches.map(t => <span className="tech-pill" key={t}>{t}</span>)}
                    </div>
                )}
            </div>
            <div className="proj-row-actions">
                {live && (
                    <a href={live} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`${liveLabel}: ${title}`}>
                        <Icon name="open-outline" />
                        {liveLabel}
                    </a>
                )}
                {github && (
                    <a href={github} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`GitHub: ${title}`}>
                        <Icon name="logo-github" />
                        GitHub
                    </a>
                )}
            </div>
        </li>
    );
}

// ── TAG FILTER ────────────────────────────────────────────────

// How the panel looked at each history entry, so Back restores the same page height
const panelByEntry = new Map();

function TagFilter({ selectedTags, setSelectedTags }) {
    const { key } = useLocation();
    const [isOpen, setIsOpen] = useState(() => panelByEntry.get(key)?.isOpen ?? false);
    const [showsAll, setShowsAll] = useState(() => panelByEntry.get(key)?.showsAll ?? false);

    useEffect(() => {
        panelByEntry.set(key, { isOpen, showsAll });
    }, [key, isOpen, showsAll]);

    // A selected tag stays visible even when it isn't a common one
    const shownTags = showsAll ? ALL_TAGS : ALL_TAGS.filter(t => COMMON_TAGS.has(t) || selectedTags.includes(t));
    const hiddenCount = ALL_TAGS.length - shownTags.length;

    const toggle = tag =>
        setSelectedTags(
            selectedTags.includes(tag) ? selectedTags.filter(t => t !== tag) : [...selectedTags, tag]
        );

    return (
        <div className="tag-filter">
            <button
                type="button"
                className="tag-filter-toggle"
                onClick={() => setIsOpen(o => !o)}
                aria-expanded={isOpen}
            >
                Filter by tag
                {selectedTags.length > 0 && (
                    <span className="tag-filter-count">{selectedTags.length}</span>
                )}
                <Icon
                    name="chevron-down-outline"
                    className={`tag-filter-chevron ${isOpen ? 'is-open' : ''}`} />
            </button>

            {isOpen && (
                <div className="tag-filter-wrap">
                    {shownTags.map(tag => (
                        <button
                            key={tag}
                            type="button"
                            aria-pressed={selectedTags.includes(tag)}
                            className={`tag-filter-btn ${selectedTags.includes(tag) ? 'active' : ''}`}
                            onClick={() => toggle(tag)}
                        >
                            {tag}
                        </button>
                    ))}
                    {(showsAll || hiddenCount > 0) && (
                        <button
                            type="button"
                            className="tag-filter-btn tag-filter-more"
                            aria-expanded={showsAll}
                            onClick={() => setShowsAll(s => !s)}
                        >
                            {showsAll ? 'Show fewer' : `${hiddenCount} more`}
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

// ── PAGE ──────────────────────────────────────────────────────

function Projects() {
    // Selected tags live in the URL, so they survive Back and can be shared
    const [searchParams, setSearchParams] = useSearchParams();
    const selectedTags = searchParams.getAll('tag');
    const setSelectedTags = tags =>
        setSearchParams(tags.map(t => ['tag', t]), { replace: true, preventScrollReset: true });

    const isFiltering = selectedTags.length > 0;
    const filtered = filterAndSort(ALL_PROJECTS, selectedTags);
    const resultText = `${filtered.length} project${filtered.length !== 1 ? 's' : ''} with ${selectedTags.length > 1 ? 'any of these tags' : 'this tag'}`;

    return (
        <Layout pageIndex={3}>
            {/* ── HERO ─────────────────────────────────── */}
            <div className="proj-hero page-hero">
                <div>
                    <h1 className="page-title">Projects</h1>
                    <p className="page-sub">{ALL_PROJECTS.length} projects across applications, websites, and games</p>
                </div>
            </div>

            <div className="section proj-outer">

                <div className="proj-toolbar">
                    {!isFiltering && (
                        <nav className="proj-jump" aria-label="Project categories">
                            {CATEGORIES.map(c => (
                                <Link key={c.id} to={{ hash: c.id }} replace className="proj-jump-link">{c.title}</Link>
                            ))}
                        </nav>
                    )}
                    <TagFilter
                        selectedTags={selectedTags}
                        setSelectedTags={setSelectedTags}
                    />
                </div>

                {/* Stays mounted so screen readers hear the count change */}
                <div className={isFiltering ? 'proj-result-bar' : undefined}>
                    <p className="meta" role="status">{isFiltering ? resultText : ''}</p>
                    {isFiltering && (
                        <button type="button" className="proj-clear-btn" onClick={() => setSelectedTags([])}>
                            Clear filters
                        </button>
                    )}
                </div>

                {/* ── RESULTS ──────────────────────────────── */}
                {isFiltering ? (
                    <section className="proj-section" aria-label="Filtered results">
                        <ul className="proj-list">
                            {filtered.map(p => (
                                <ProjectRow key={p.path} {...p} matches={p.tags.filter(t => selectedTags.includes(t))} />
                            ))}
                        </ul>
                    </section>
                ) : (
                    <>
                        <section className="proj-section proj-featured">
                            <h2 className="section-title">Featured</h2>
                            <FeaturedProjects linkState={FROM_LIST} />
                        </section>

                        {CATEGORIES.map(c => (
                            <section key={c.id} id={c.id} className="proj-section">
                                <h2 className="section-title">{c.title}</h2>
                                <ul className="proj-list">
                                    {c.projects.map(p => <ProjectRow key={p.path} {...p} />)}
                                </ul>
                            </section>
                        ))}
                    </>
                )}
            </div>
        </Layout>
    );
}

export default Projects;
