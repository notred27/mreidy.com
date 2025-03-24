import { Link } from "react-router-dom";
import arrow from "../../assets/icons/right-arrow.svg"


export default function InfoCard({title, desc, linkText, linkDir, bg}) {

    return (
        <div className={`sectionCard ${bg}`}>
            <div className=" ">
                <h2>{title}</h2>
            </div>

            <p>
                {desc}
            </p>

            <Link className="routerLink" to={linkDir}>
                <div style={{ display: "grid", gridTemplateColumns: "90% 10%", alignItems: "center", height: "30px", gap: "5px" }}>
                    <p style={{ margin: "0px", fontWeight: "bolder" }}>
                        {linkText}
                    </p>
                    <img src={arrow} alt="decorative-arrow" style={{ height: "20px" }} />
                </div>
            </Link>
        </div>
    )
}

