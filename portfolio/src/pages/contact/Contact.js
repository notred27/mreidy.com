import Layout from '../../components/Layout.js';

import resumeFile from '../../assets/files/resume.pdf';

import mePic from '../../assets/images/fallback/galla.png';
import linkedin from '../../assets/logos/linkedin.webp'
import github from '../../assets/logos/github.webp'
import orcid from '../../assets/logos/ORCID.png'

import './Contact.css'

export default function Contact() {

    return (
        <Layout pageIndex={5}>

            <div style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "space-evenly" }}>

                <div>



                    <h1>Thanks for your interest!</h1>

                    <img src={mePic} style={{height:"200px", marginLeft:"50%", translate:"-50% 0%"}} />

                    <div style={{display:"flex", justifyContent:"space-evenly",  width:"min(400px, 100vw)"}} >
                        <div className='resumeBtn'>
                            <a href={resumeFile} >View Resume</a>

                        </div>

                        <div className='resumeBtn'>
                            <a href={resumeFile} >View CV</a>
                        </div>
                        <br />


                    </div>
                    {/* <div style={{fontSize:"12px", color:"#f0f0f0", width:"min(400px, 100vw)", textAlign:"center"}}>
                        <i >(Last updated 6/16/25)</i>

                    </div> */}


                    <p style={{maxWidth:"380px"}}>
                        You can connect with me through socials or the provided form.
                        Alternatively, you can reach me at <strong ><a style={{color:"var(--pink-accent)"}} href="mailto:mreidy3@u.rochester.edu">mreidy3@u.rochester.edu</a></strong>.
                        Thanks for visiting my site!

                    </p>

                    <div style={{display:"flex", justifyContent:"space-evenly"}}>
                        <a href='https://github.com/notred27' >
                            <img src={github} alt='github' className='heroLinkIcon' />
                        </a>

                        <a href='https://www.linkedin.com/in/michael-p-reidy/'>
                            <img src={linkedin} alt='linkedin' className='heroLinkIcon' />
                        </a>

                        <a href='https://orcid.org/0009-0002-6850-032X'>
                            <img src={orcid} alt='orcid' className='heroLinkIcon' />
                        </a>

                        {/* <a href={resumeFile}>
                            <ion-icon name='document-text-outline' style={{ fontSize: '40px', color: 'white' }} />
                        </a> */}
                    </div>


                </div>

                <div className='noise formContainer  ' >
                    <form target="_blank" action="https://formsubmit.co/ceb42c4f4ea00a8315882b3cf6ad3b5d " method="POST">
                        <input type="name" name="name" placeholder='Full Name' required />

                        <input type="email" name="email" placeholder='Email Address' required />

                        <textarea placeholder="Your Message" class="form-control" name="message" rows="10" required />

                        <button type='submit'>Send</button> 
                    </form>



                </div>
            </div>


        </Layout>

    )
}

