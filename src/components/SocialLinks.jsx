import github from '../assets/logos/github.webp';
import linkedin from '../assets/logos/linkedin.webp';
import orcid from '../assets/logos/ORCID.png';
import riftingWrapped from '../assets/logos/rifting-wrapped.png';
import resumeFile from '../assets/files/resume.pdf';
import Icon from './Icon.jsx';

export default function SocialLinks({ withResume = false, withRiftingWrapped = false }) {
    return (
        <div className="social-links">
            <a href="https://github.com/notred27" className="social-link" aria-label="GitHub">
                <img src={github} alt="" />
            </a>
            <a href="https://www.linkedin.com/in/michael-p-reidy/" className="social-link" aria-label="LinkedIn">
                <img src={linkedin} alt="" />
            </a>
            <a href="https://orcid.org/0009-0002-6850-032X" className="social-link" aria-label="ORCID">
                <img src={orcid} alt="" />
            </a>
            {withRiftingWrapped && (
                <a href="https://www.riftingwrapped.com/" className="social-link" aria-label="Rifting Wrapped" title="Rifting Wrapped">
                    <img src={riftingWrapped} alt="" />
                </a>
            )}
            {withResume && (
                <a href={resumeFile} className="social-link" aria-label="Resume">
                    <Icon name="document-text-outline" />
                </a>
            )}
        </div>
    );
}
