import { Link } from 'react-router-dom';
import './experience-snapshot.css';
import Icon from '../../components/Icon.jsx';

const EXPERIENCES = [
    {
        title: 'Software Engineer',
        company: 'Fora Travel',
        dates: 'Sep 2026 — Present',
        desc: 'Full-stack websites and internal tooling',
    },
    {
        title: 'Lead Software Developer',
        company: 'Waffle Works Games',
        dates: 'Jun 2025 — Present',
        desc: 'Technical lead on narrative games in Godot and Unreal Engine',
    },
    {
        title: 'Freelance Software Engineer',
        company: 'Independent Contractor',
        dates: 'May 2026 — Sep 2026',
        desc: 'Built and maintained web applications for clients',
    },
];

function ExperienceSnapshot() {
    return (
        <section className="section">
            <h2 className="section-title">Experience</h2>

            <div className="exp-list">
                {EXPERIENCES.map(e => (
                    <div className="exp-item" key={e.title + e.company}>
                        <div className="exp-meta">
                            <span className="meta">{e.dates}</span>
                        </div>
                        <div className="exp-body">
                            <div className="exp-header">
                                <h3 className="exp-title">{e.title}</h3>
                                <span className="exp-company">{e.company}</span>
                            </div>
                            <p className="exp-desc">{e.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <Link to="/experience" className="btn exp-more">
                Full work history
                <Icon name="arrow-forward-outline" />
            </Link>
        </section>
    );
}

export default ExperienceSnapshot;