import { CiSearch } from "react-icons/ci";
import { TfiMenuAlt } from "react-icons/tfi";
import { GoHeartFill } from "react-icons/go";
import { BiSolidBell } from "react-icons/bi";
import { IoIosSettings } from "react-icons/io";
import { RxHamburgerMenu } from "react-icons/rx";
import { MdCarRental } from "react-icons/md";
import { Link } from "react-router";
import { useCarctx } from "../Context/CarContext";
import { useState,useRef, useEffect } from "react";
import { useLocation,useNavigate } from "react-router";


export default function Header({Burger,Picture,FilterInput})
{
    const {setShowNotification,showNotification,item}=useCarctx();
    const [show,setShow]=useState(false);
    const [open,setOpen]=useState(false); ///Burger menu state
    const [NotificationOpen,setNotificationOpen]=useState(false); ///Notification state
    const location=useLocation();
    const navigate = useNavigate();
    const currentPage=location.pathname;

const MenuRef=useRef(null);
const NotificationRef=useRef(null);
const showPages=["carRent","category","details","favorites"];

    const handleShow=()=>{
        setShow(!show);
    };
    const handleNavigation=()=>{
        navigate("/");
    };
    ////Burger Menu useEffect
    useEffect(() => {
    if (MenuRef.current) {
        MenuRef.current.style.transform = "translateX(-210px)"; // hidden
    }
    }, []);

const toggleMenu = () => {
    setOpen(prev => {
        if (MenuRef.current) 
        {
            MenuRef.current.style.transform = prev
                ? "translateX(210px)"   // open
                : "translateX(-210px)"; // close
        }
        return !prev;
    });
};

    ///Notification useEffect
    useEffect(() => {
    if (NotificationRef.current) {
        NotificationRef.current.style.transform = "translateY(-80px)"; // hidden
    }
    }, []);
    
    const toggleMotification =()=>{
        setNotificationOpen((prev)=>{
            if(NotificationRef.current)
                {
                    NotificationRef.current.style.transform=prev ? "translateY(190px)" : "translateY(-80px)"; // open/close
                }
                return !prev;
        });
    };
    return(
    <header style={{zIndex:"var(--HeaderZIndex)",
                    paddingTop:"var(--HeaderPaddingY)",
                    paddingBottom:"var(--HeaderPaddingY)",
                    boxShadow: "var(--HeaderShadowEnable)",
                    backgroundColor:"var(--HeaderbgColor)",
                    paddingLeft:"var(--paddingLeft)"
                }}
                    className="relative sm:pr-11 sm:pl-16 sm:flex sm:justify-between sm:items-center">
        {/*Primul Container*/}
        <div className="flex items-start flex-col ml-0 md:flex md:items-center md:flex-row  lg:flex-row">
            <h2 style={{color:"var(--HeaderlogoColor)",
                        fontSize:"var(--HeaderLogoFontSize)",
                        fontWeight:"var(--HeaderLogoFontWeight)"
                        }} 
                        className="flex flex-col justify-start md:flex md:justify-center md:items-center lg:justify-center lg:items-center">
                <RxHamburgerMenu style={{color:"var(--HeaderBurgerColor)"}} onClick={()=>toggleMenu()} className={`${Burger} cursor-pointer`} />
                <Link to="/" ><span style={{color:`var(--logoColor)`}} className="cursor-poiter mt-4 text-[18px] md:font-bold md:text-[32px] md:flex md:justify-center md:items-center md:mt-0">
                    MORENT
                </span>
                </Link>
            </h2>
            <div
                ref={MenuRef}
                style={{color:"var(--HeaderBurgerMenuColor)"}}
                className="absolute top-20 left-0 transition-transform duration-900 
                -translate-x-full md:hidden bg-gray-400 p-3 rounded-lg z-50"
            >
                <ul className="flex flex-col gap-2">
                    <Link to="/favorites">
                    <li className="text-white hover:text-black hover:bg-gray-100 p-2 rounded-lg cursor-pointer flex items-center gap-2">
                        Favorites <GoHeartFill className="text-red-600" />
                    </li>
                    </Link>

                    <li className="text-white hover:text-black hover:bg-gray-100 p-2 rounded-lg cursor-pointer flex items-center gap-2">
                        Settings <IoIosSettings className="text-gray-400" />
                    </li>
                </ul>
            </div>

            <div className={FilterInput}>
                <CiSearch className="absolute top-2 left-5 text-2xl"/>
                <input
                    type="search"
                    className="w-full max-w-400 sm:max-w-[490px] md:w-[228px] lg:w-[518px]
                    border border-gray-200 rounded-[23px]
                    pl-10 pr-3 py-2 text-sm outline-none"
                    placeholder="Search something here"
                />

                <TfiMenuAlt className="border ml-32 border-gray-200 text-3xl relative w-[40px] h-[40px] p-2.5 rounded-lg
                                        md:ml-0 md:border-none md:relative md:top-0 md:right-12 md:text-2xl"/>
            </div>
        </div>
        {/*Al doilea Container*/}
        <div className="flex gap-3 justify-start items-start md:justify-center lg:justify-center items-center relative">
            <div className="hidden md:flex md:gap-3 md:justify-center md:items-center md:relative">
                {currentPage.includes("favorites") && (<div>
                    {showNotification && <div className="w-[15px] h-[15px] rounded-full bg-orange-600 absolute bottom-7 right-[25%]"></div>}
                </div>)}
                {!currentPage.includes("favorites") && (<div>
                    {showNotification && <div className="w-[15px] h-[15px] rounded-full bg-orange-600 absolute bottom-7 right-[34%]"></div>}
                </div>)}
                {currentPage.includes("favorites") && (<Link to="/carRent">
                <MdCarRental 
                style={{width:"var(--HeaderIconSize)",
                        height:"var(--HeaderIconSize)",
                        padding:"var(--HeaderIconPadding)"
                        }} 
                className="border border-gray-200 rounded-full text-gray-500 text-2xl"/></Link>)}
                <Link to="/favorites"><GoHeartFill style={{width:"var(--HeaderIconSize)",
                                                        height:"var(--HeaderIconSize)",
                                                        padding:"var(--HeaderIconPadding)"}} 
                    className="border border-gray-200 rounded-full text-gray-500 text-2xl"/></Link>
                <BiSolidBell style={{width:"var(--HeaderIconSize)",
                                                        height:"var(--HeaderIconSize)",
                                                        padding:"var(--HeaderIconPadding)"}}  
                                                        onClick={()=>{handleShow(),setShowNotification(false),toggleMotification()}} 
                                                        className="cursor-pointer border border-gray-200 rounded-full text-gray-500 text-2xl" />
                <Link to="/"><IoIosSettings style={{width:"var(--HeaderIconSize)",
                                                        height:"var(--HeaderIconSize)",
                                                        padding:"var(--HeaderIconPadding)"}}   
                                                        className="cursor-pointer border border-gray-200 rounded-full text-gray-500 text-2xl"/></Link>
            </div>
            {/*Notification Hide on DashBoard*/}
            {!currentPage.includes("") && (<div ref={NotificationRef}  className={`absolute transition-transform duration-300 md:flex  bg-white hover:bg-blue-400 hover:text-white hidden md:block md:-top-30 right-8 ${showNotification ? "z-9":" z-50"} brightness-[1.2] bg-white p-3 border border-gray-500 rounded-lg shadow-md hover:shadow-lg cursor-pointer w-90 h-20 `}>
                {item && (
                    <Link to={`/payment/${item.id}`} className="flex items-center  gap-3">
                        <div>
                            {item.images && item.images.length > 0 && (
                                <img
                                    src={`http://localhost:1337${item.images?.[0]?.formats?.medium?.url || item.images?.[0]?.url}`} 
                                    alt={item.name}
                                    className="w-30 h-20 object-contain"
                                />
                            )}
                        </div>
                        <div>
                            <div><span className="font-semibold">{item.name}</span> <span className="text-gray-800"> is still in your cart!</span></div>
                            <p className="text-[11px] text-gray-800"> Hey there! Don't forget to complete your payment for the {item.name}. Click here to proceed.</p>
                        </div>
                    </Link>
                )}
            </div>)}
            {(showPages.some((page)=>currentPage.includes(page))) && (<div ref={NotificationRef}  className={`absolute transition-transform duration-300 md:flex  bg-white hover:bg-blue-400 hover:text-white hidden md:block md:-top-30 right-8 ${showNotification ? "z-9":" z-50"} brightness-[1.2] bg-white p-3 border border-gray-500 rounded-lg shadow-md hover:shadow-lg cursor-pointer w-90 h-20 `}>
                {item && (
                    <Link to={`/payment/${item.id}`} className="flex items-center gap-3">
                        <div>
                            {item.images && item.images.length > 0 && (
                                <img
                                    src={`http://localhost:1337${item.images?.[0]?.formats?.medium?.url || item.images?.[0]?.url}`} 
                                    alt={item.name}
                                    className="w-30 h-20 object-contain"
                                />
                            )}
                        </div>
                        <div>
                            <div><span className="font-semibold">{item.name}</span> <span className="text-gray-800"> is still in your cart!</span></div>
                            <p className="text-[11px] text-gray-800"> Hey there! Don't forget to complete your payment for the {item.name}. Click here to proceed.</p>
                        </div>
                    </Link>
                )}
            </div>)}
            <img src="/Profil.png" 
                alt="Profile" 
                style={{width:"var(--HeaderIconSize)",
                        height:"var(--HeaderIconSize)"
                }}
                className={`${Picture}`} 
            />
        </div>
    </header>)
}