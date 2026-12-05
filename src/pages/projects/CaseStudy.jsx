import SkeletonImg from '../../components/SkeletonImg.jsx';

// The longer write-up some projects have, from the caseStudy field in ProjectData.
// Every part is optional, and a part with nothing in it isn't shown
function CaseStudy({ glance = [], goal, contributionsTitle = 'My contributions', contributions = [], outcome, reflection }) {
	const text = (title, body) => body && (
		<section className="pp-section">
			<h2 className="pp-label">{title}</h2>
			<p className="pp-description">{body}</p>
		</section>
	);

	return (
		<>
			{glance.length > 0 && (
				<section className="pp-section">
					<h2 className="pp-label">At a glance</h2>
					<dl className="cs-glance">
						{glance.map(g => (
							<div key={g.label}>
								<dt>{g.label}</dt>
								<dd>{g.value}</dd>
							</div>
						))}
					</dl>
				</section>
			)}

			{text('The goal', goal)}

			{contributions.length > 0 && (
				<section className="pp-section">
					<h2 className="pp-label">{contributionsTitle}</h2>
					{contributions.map(c => (
						<div className="cs-contribution" key={c.title}>
							<h3>{c.title}</h3>
							<p className="pp-description">{c.text}</p>
							{c.image && (
								<figure className="cs-figure">
									<SkeletonImg src={c.image} alt={c.imageAlt ?? ''} loading="lazy" />
									{c.caption && <figcaption className="meta">{c.caption}</figcaption>}
								</figure>
							)}
						</div>
					))}
				</section>
			)}

			{text('Outcome', outcome)}
			{text('What I learned', reflection)}
		</>
	);
}

export default CaseStudy;
