import {useState} from "react";
import { useEffect } from "react";
export default function Footer()
{
    const [isDesktop,setisDesktop]=useState(false);
    useEffect(()=>{
        const handleBar=()=>{
            setisDesktop(window.innerWidth < 990);
        };
        handleBar();
        window.addEventListener("resize",handleBar);
        return()=>removeEventListener("resize",handleBar);
    },[]);
    return(
        <>
    <footer className="bg-[var(--FooterbgColor)] transition-colors duration-300">
        <section className="flex items-center max-w-360 md:justify-between pl-15 pb-10">
            <section className="flex flex-col md:flex-grow-10 md:justify-between  md:items-center md:flex-row ">
                <section className="flex flex-col">
                    <div style={{color:"var(--FooterLogoColor)",
                            fontSize:"var(--FooterLogoFontSize)",
                            fontWeight:"var(--FooterLogoFontWeight)"
                            }} 
                            className="mt-5 flex justify-start items-center">
                            MORENT
                    </div>
                    <p style={{color:"var(--FooterDescriptionColor)",fontSize:"var(--FooterDescriptionFontSize)"}}>
                        Our vision is to provide convenience <br /> and help increase your sales business.
                    </p>
                </section>

                <section className="grid grid-cols-2 gap-4 w-142 mt-25 md:grid-cols-3">
                    <div>
                        <h1 style={{fontSize:"var(--FooterHeadersFontSize)",
                                    color:"var(--FooterHeadersColor)",
                                    fontWeight:"var(--FooterHeadersFontWeight)",
                                    marginBottom:"var(--FooterHeadersMarginBottom)"
                                }}>
                            About
                        </h1>
                        <ul style={{color:"var(--FooterColumnsParagraphColor)"}} className="flex flex-col gap-3">
                            <li>How it Works</li>
                            <li>Featured</li>
                            <li>Partnership</li>
                            <li>Business Relation</li>
                        </ul>
                    </div>
                    <div>
                        <h1 style={{fontSize:"var(--FooterHeadersFontSize)",
                                    color:"var(--FooterHeadersColor)",
                                    fontWeight:"var(--FooterHeadersFontWeight)",
                                    marginBottom:"var(--FooterHeadersMarginBottom)"
                                }}>
                            Socials  
                        </h1>
                        <ul style={{color:"var(--FooterColumnsParagraphColor)"}} className="flex flex-col gap-3">
                            <li>Discord</li>
                            <li>Instagram</li>
                            <li>Twitter</li>
                            <li>Facebook</li>
                        </ul>
                    </div>
                    <div>
                        <h1 style={{fontSize:"var(--FooterHeadersFontSize)",
                                    color:"var(--FooterHeadersColor)",
                                    fontWeight:"var(--FooterHeadersFontWeight)",
                                    marginBottom:"var(--FooterHeadersMarginBottom)"
                                }}>
                            Community
                        </h1>
                        <ul style={{color:"var(--FooterColumnsParagraphColor)"}} className="flex flex-col gap-3">
                            <li>Events</li>
                            <li>Blog</li>
                            <li>Podcast</li>
                            <li>Invite a friend</li>
                        </ul>
                    </div>
                </section>
            </section>
        </section>
        {isDesktop ? (
        <hr style={{display:"none",color:"none"}}/>
    ):
        (<hr style={{width:"92%",margin:"0 auto",color:"#c8ccd1ff",height:"2px"}}/>)}

        <section className="flex justify-between flex-col-reverse  items-center gap-4 bg-white pl-15 pr-15 pt-10 pb-10  sm:flex-row">
            <div>©2022 MORENT. All rights reserved</div>
            <div className="flex flex-row gap-26">
                <span>Privacy & Policy</span>
                <span>Terms & Conditions</span>
            </div>
        </section>
    </footer>

    
    </>)
    
}