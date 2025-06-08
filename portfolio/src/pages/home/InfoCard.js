import { Link } from "react-router-dom";


export default function InfoCard({title, desc, linkText, linkDir, bg}) {

    return (
        <div className={`sectionCard ${bg}`}>
            <h2>{title}</h2>
            <p>{desc}</p>
            <Link className='routerLink' to={linkDir}>
                <div className='infoBtn'>
                    <p className='infoBtnText'>
                        {linkText}
                    </p>
                    <ion-icon name='arrow-forward-outline'/>
                </div>
            </Link>
        </div>
    );
}

