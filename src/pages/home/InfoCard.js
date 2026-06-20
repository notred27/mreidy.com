import { Link } from "react-router-dom";


export default function InfoCard({ title, desc, linkText, linkDir, bg, image }) {

    return (

        <div className="card">
            <div className={`card-image ${bg} `} />
            <div className="card-content">
                {/* <img src={image} /> */}
                <h2>{title}</h2>
                <p className="card-desc">{desc}</p>
                <p className="card-link">
                    <Link to={linkDir}>
                        {linkText}
                        <ion-icon name="arrow-forward-outline" />
                    </Link>
                </p>
            </div>
        </div>


    );
}

