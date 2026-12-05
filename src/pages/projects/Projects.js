import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";

import { applications, websites, games } from './ProjectData.js';
import Layout from '../../components/Layout.js';

import "./Projects.css";

// ── TAG FILTERING ─────────────────────────────────────────────

const COMMON_TAG_COUNT = 10;

function countTags() {
    const counts = new Map();
    [...applications, ...websites, ...games].forEach(p =>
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
            return bM - aM;
        });
}

// ── PROJECT CARD ──────────────────────────────────────────────

function ProjectCard({ path, image, title, tags, year }) {
    return (
        <Link to={`/projects/${path}`} state={{ listDepth: 1 }} className="proj-card">
            <div className="proj-card-img-wrap">
                <img
                    src={image}
                    alt={title}
                    className="proj-card-img"
                    loading="lazy"
                />
            </div>
            <div className="proj-card-body">
                {/* <div className="proj-card-meta">
                    {year && <span className="proj-card-year">{year}</span>}
                </div> */}
                <h3 className="proj-card-title">{title}</h3>
                <div className="proj-card-tags">
                    {tags.slice(0, 4).map(t => (
                        <span className="tech-pill" key={t}>{t}</span>
                    ))}
                    {tags.length > 4 && (
                        <span className="tech-pill proj-card-more">+{tags.length - 4}</span>
                    )}
                </div>
            </div>
        </Link>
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
                <ion-icon
                    name="chevron-down-outline"
                    className={`tag-filter-chevron ${isOpen ? 'is-open' : ''}`}
                />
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

// ── SECTION ───────────────────────────────────────────────────

function ProjectSection({ id, title, projects }) {
    if (projects.length === 0) return null;
    return (
        <section id={id} className="proj-section">
            <h2 className="section-title">{title}</h2>
            <div className="proj-grid">
                {projects.map(p => <ProjectCard key={p.path} {...p} />)}
            </div>
        </section>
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
    const allProjects = [...applications, ...websites, ...games];
    const filtered    = filterAndSort(allProjects, selectedTags);

    return (
        <Layout pageIndex={3}>
            {/* ── HERO ─────────────────────────────────── */}
            <div className="proj-hero page-hero">
                <div>
                    <h1 className="page-title">Projects</h1>
                    <p className="page-sub">{allProjects.length} projects across applications, websites, and games</p>
                </div>
            </div>

            <div className="section proj-outer">

                {/* ── TAG FILTER ───────────────────────────── */}
                <TagFilter
                    selectedTags={selectedTags}
                    setSelectedTags={setSelectedTags}
                />

                {/* ── RESULTS ──────────────────────────────── */}
                {isFiltering ? (
                    <section className="proj-section">
                        <p className="meta">
                            {filtered.length} match{filtered.length !== 1 ? 'es' : ''}
                        </p>
                        <h2 className="section-title">
                            Filtered results
                            <button
                                className="proj-clear-btn"
                                onClick={() => setSelectedTags([])}
                            >
                                Clear filters
                            </button>
                        </h2>
                        <div className="proj-grid">
                            {filtered.map(p => <ProjectCard key={p.path} {...p} />)}
                        </div>
                    </section>
                ) : (
                    <>
                        <ProjectSection
                            id="applications"
                            title="Applications"
                            projects={applications}
                        />

                        <ProjectSection
                            id="websites"
                            title="Websites"
                            projects={websites}
                        />

                        <ProjectSection
                            id="games"
                            title="Games"
                            projects={games}
                        />
                    </>
                )}
            </div>
        </Layout>
    );
}

export default Projects;