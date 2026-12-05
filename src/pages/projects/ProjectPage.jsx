import { useParams, useLocation, useNavigate, Link } from "react-router-dom";

import Layout from '../../components/Layout.jsx';
import SkeletonImg from '../../components/SkeletonImg.jsx';
import ErrorPage from "../errors/ErrorPage.jsx";
import CaseStudy from './CaseStudy.jsx';

import { applications, websites } from './ProjectData.js';
import { LIST_ORDER } from './projectList.js';

import './ProjectPage.css';
import Icon from '../../components/Icon.jsx';

function getCategory(project) {
	if (applications.find(p => p.path === project.path)) return { label: 'Applications', anchor: 'applications' };
	if (websites.find(p => p.path === project.path)) return { label: 'Websites', anchor: 'websites' };
	return { label: 'Games', anchor: 'games' };
}

function ProjectPage() {
	const { slug } = useParams();
	const navigate = useNavigate();
	// How many history entries back the project list is, if the visitor came from it
	const listDepth = useLocation().state?.listDepth;
	const pagerState = listDepth ? { listDepth: listDepth + 1 } : undefined;
	const idx = LIST_ORDER.findIndex(p => p.path === slug);
	const project = LIST_ORDER[idx];

	if (!project) return <ErrorPage />;

	// Go back through history when possible, which keeps the list's filters and scroll position
	const handleBack = e => {
		if (!listDepth || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		e.preventDefault();
		navigate(-listDepth);
	};

	// Clips wait for the play button when the visitor asks for less motion
	const reducesMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

	const category = getCategory(project);
	const prev = LIST_ORDER[idx - 1] ?? null;
	const next = LIST_ORDER[idx + 1] ?? null;

	return (
		<Layout pageIndex={3} title={project.title}>
			<div className="wrap pp-outer">

				{/* ── HERO ───────────────────────────────────────── */}
				<header className="pp-header">
					<Link to="/projects" className="pp-back-link" onClick={handleBack}>
						<Icon name="arrow-back-outline" />
						Back to projects
					</Link>
					<h1 className="page-title">{project.title}</h1>
					<p className="meta">{category.label}{project.year && ` · ${project.yearLabel ?? project.year}`}</p>
				</header>

				<div className="pp-hero">
					{project.clip ? (
						<video
							key={project.path} // a new element per project, so previous/next loads the new clip
							src={project.clip}
							poster={project.image}
							className="pp-hero-img"
							aria-label={`${project.title} animated title screen`}
							autoPlay={!reducesMotion}
							preload={reducesMotion ? 'none' : 'auto'}
							controls
							loop
							muted
							playsInline
						/>
					) : (
						<SkeletonImg src={project.image} alt={project.title} className="pp-hero-img" />
					)}
				</div>

				{/* ── BODY ───────────────────────────────────────── */}
				<div className="pp-body">

					{/* ── LEFT COLUMN ──────────────────────────── */}
					<div className="pp-main">

						{/* Description */}
						<section className="pp-section">
							<h2 className="pp-label">Overview</h2>
							<p className="pp-description">{project.description}</p>
						</section>

						{/* A case study says more than the highlights, so it replaces them */}
						{project.caseStudy ? (
							<CaseStudy {...project.caseStudy} />
						) : project.highlights?.length > 0 && (
							<section className="pp-section">
								<h2 className="pp-label">Highlights</h2>
								<ul className="pp-highlights">
									{project.highlights.map(h => (
										<li key={h} className="pp-highlight-item">{h}</li>
									))}
								</ul>
							</section>
						)}
					</div>

					{/* ── RIGHT SIDEBAR ────────────────────────── */}
					<aside className="pp-sidebar">

						{/* Links */}
						<div className="pp-sidebar-block">
							<p className="pp-sidebar-label">Links</p>
							<div className="pp-link-stack">
								{project.github && (
									<a
										href={project.github}
										target="_blank"
										rel="noopener noreferrer"
										className="pp-link-btn pp-link-github"
									>
										<Icon name="logo-github" />
										View on GitHub
									</a>
								)}
								{project.live && (
									<a
										href={project.live}
										target="_blank"
										rel="noopener noreferrer"
										className="pp-link-btn pp-link-live"
									>
										<Icon name="open-outline" />
										{project.liveLabel ?? 'Live demo'}
									</a>
								)}
								{project.video && (
									<a
										href={project.video}
										target="_blank"
										rel="noopener noreferrer"
										className="pp-link-btn"
									>
										<Icon name="logo-youtube" />
										Watch playthrough
									</a>
								)}
								{!project.github && !project.live && !project.video && (
									<span className="pp-no-links">No public links available</span>
								)}
							</div>
						</div>

						{/* Tech stack */}
						{project.tags?.length > 0 && (
							<div className="pp-sidebar-block">
								<p className="pp-sidebar-label">Tech stack</p>
								<div className="pp-tag-grid">
									{project.tags.map(t => (
										<span className="tech-pill" key={t}>{t}</span>
									))}
								</div>
							</div>
						)}
					</aside>
				</div>

				{/* ── PREV / NEXT ─────────────────────────────────── */}
				<div className="pp-pagination">
					{prev ? (
						<Link to={`/projects/${prev.path}`} state={pagerState} className="pp-page-link pp-page-prev">
							<span className="pp-page-dir">Previous</span>
							<span className="pp-page-name">{prev.title}</span>
						</Link>
					) : <div />}
					{next ? (
						<Link to={`/projects/${next.path}`} state={pagerState} className="pp-page-link pp-page-next">
							<span className="pp-page-dir">Next</span>
							<span className="pp-page-name">{next.title}</span>
						</Link>
					) : <div />}
				</div>

			</div>
		</Layout>
	);
}

export default ProjectPage;