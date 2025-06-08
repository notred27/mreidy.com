import Router from "../../Router";


// import tmp from '../../assets/2tris.png'
import HorizontalInfo from './HorizontalInfo'
// import VerticalInfo from './VerticalInfo'
// import useResize from "../../useResize";

function About() {
    // const [w, h] = useResize();


    return (
        <>
            <Router pageIndex={1}/>


        {/* {w < 1000 ?
            <VerticalInfo></VerticalInfo>
            : */}
            <HorizontalInfo></HorizontalInfo>
        {/* } */}




          

            <footer>
                Michael Reidy, 2025
            </footer>

        </>
        
    )
}

export default About;