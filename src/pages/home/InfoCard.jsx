import { Link } from "react-router-dom";
import Icon from '../../components/Icon.jsx';


export default function InfoCard({ title, desc, linkText, linkDir, image }) {

    return (
        <Link to={linkDir} className="info-card">
            {image && <img src={image} alt="" className="info-card-icon" />}
            <h3>{title}</h3>
            <p>{desc}</p>
            <span className="info-card-link">
                {linkText}
                <Icon name="arrow-forward-outline" />
            </span>
        </Link>
    );
}
