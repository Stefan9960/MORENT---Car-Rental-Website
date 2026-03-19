import Header from "../components/Header";
import Footer from "../components/Footer";
import PickDrop from "../components/PickDrop";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { useNavigate } from "react-router";

import { FaGasPump, FaUsers } from "react-icons/fa";
import { GiSteeringWheel } from "react-icons/gi";
import { GoHeart } from "react-icons/go";
import { Swiper, SwiperSlide } from "swiper/react";
import { useCarctx } from "../Context/CarContext";
import "swiper/css";

export default function Home() {
    const {popCars,recomCars,luxuryCars,electricCars,addToFav,favorites}=useCarctx();
    const [isMobile,setIsMobile]=useState(false);
    const [showContent,setShowContent]=useState(false);

    const navigate = useNavigate();
    useEffect(() => {
    const handleResize = () => {
        setIsMobile(window.innerWidth < 768);     
    };

    handleResize(); 
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleDisplay = () => setShowContent((prev) => !prev);
    ////Save to localStorage categories to retrieve on detailsPage
    const handleRecom=(recomCar)=>{
        localStorage.setItem("selectedRecom",JSON.stringify(recomCar));
        navigate(`/details/recomendation-cars/${recomCar.id}`,{state:{car:recomCar,collection: "recomendation-cars"}});
    };

    const handlePopular=(popCar)=>{
        localStorage.setItem("selectedPop",JSON.stringify(popCar));
        navigate(`/details/popular-cars/${popCar.id}`,{state:{car:popCar,collection: "popular-cars"}});
    };

    const handleLuxury=(luxuryCar)=>{
        localStorage.setItem("selectedLuxury",JSON.stringify(luxuryCar));
        navigate(`/details/luxury-cars/${luxuryCar.id}`,{state:{car:luxuryCar,collection: "luxury-cars"}});
    };

    const handleElectric=(electricCar)=>{
        localStorage.setItem("selectedElectric",JSON.stringify(electricCar));
        navigate(`/details/electric-cars/${electricCar.id}`,{state:{car:electricCar,collection: "electric-cars"}});
    };
    return (
    <>
        <Header Picture="absolute -top-23 right-9  sm:relative sm:-top-5 sm:right-2 md:relative md:right-0 md:top-0" 
                Burger="text-gray-500 max-w-200 flex-grow-9 hidden md:hidden lg:hidden"
                FilterInput="flex flex-row relative mt-4 flex-grow-4 sm:pr-0 md:flex md:relative md:ml-12 md:mt-0"/>

        {/* Hero Section */}
        <div className="pt-9 pl-16 pr-11 mx-auto flex flex-col lg:flex-row justify-between gap-9 relative">
            {/* Left Card */}
            <div className="RadGradient lg:w-1/2 z-5 pl-6 py-8 rounded-lg text-3xl text-white relative overflow-hidden">
                <h2>
                The Best Platform <br /> for Car Rental
                </h2>
                <p className="text-[18px] mt-4">
                Ease of doing a car rental safely <br /> and reliably. Of course at a
                low price.
                </p>
                <Link to="/category">
                <button className="cursor-pointer text-[16px] mb-10 bg-blue-800 py-3 hover:bg-blue-700 px-10 rounded-lg mt-6">
                Rental Car
                </button></Link>
                <img
                src="./Koenigsegg.png"
                alt="Koenigsegg"
                className="absolute left-[80px] bottom-0 w-[180px] lg:left-50 lg:w-[300px]"
            />
            </div>

            {/* Right Card */}
            <div className="LineGradient  pl-6 py-7 pb-5 rounded-lg hidden sm:block text-3xl text-white relative overflow-hidden lg:w-1/2">
                <h2>
                    Easy way to rent a <br /> car at a low price
                </h2>
                <p className="text-[18px] mt-4">
                    Providing cheap car rental services <br /> and safe and comfortable
                    facilities.
                </p>
                <Link to="/category">
                <button className="cursor-pointer text-[16px] bg-blue-500 hover:bg-blue-400 py-3 px-8 rounded-lg mt-6 sm:pt-3">
                    Rental Car
                </button></Link>
                <img
                src="./Nissan.png"
                alt="Nissan"
                className="absolute right-[150px] sm:left-20 sm:pt-4 bottom-0 w-[180px] md:left-50 lg:w-[270px]"
                />
            </div>
        </div>

        <PickDrop classes="flex justify-center relative flex-col mt-10 gap-5 lg:gap-35 items-center md:flex-row md:justify-center md:items-center md:w-full" />

        {/* Popular Cars */}
        <section className="ml-16 mr-16">
            <div className="flex justify-between items-center">
                <h2 style={{fontSize:"var(--CategoryfontSize)",
                                    color:"var(--CategoryTextColor)",
                                    fontWeight:"var(--CategoryFontWeight)"
                            }}   
                    className="ml-4 mt-10 mb-10 text-gray-400 font-semibold">
                Popular Cars
                </h2>
                <p className="text-blue-700 cursor-pointer hover:text-blue-600">
                <Link to="/category">View all</Link>
                </p>
            </div>

            {isMobile ? (
            <Swiper slidesPerView={1.2} spaceBetween={15} loopedSlides={popCars.length} loop={true} className="grid  grid-cols-1">
                {popCars.map((popCar) => (
                <SwiperSlide
                    key={popCar.id}
                    style={{backgroundColor:"var(--CarCardbg)"}}
                    className="w-full p-5 rounded-lg relative">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold">{popCar.name}</h3>
                        <GoHeart onClick={()=>addToFav(popCar)} 
                        className={`text-xl ${favorites.some((fav)=>fav.id===popCar.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                    </div>
                    <p className="text-gray-500">{popCar.typeCar}</p>
                    <div className="flex flex-col items-center mt-10">
                        <img
                            className="object-contain w-[180px] h-[70px]"
                            src={`http://localhost:1337${
                            popCar.images?.[0]?.formats?.medium?.url ||
                            popCar.images?.[0]?.url
                            }`}
                        alt={popCar.name}
                        />
                        <div className="flex gap-3 mt-6 text-gray-600">
                            <p className="flex items-center gap-1">
                                <FaGasPump /> {popCar.gasoline} L
                            </p>
                            <p className="flex items-center gap-1">
                                <GiSteeringWheel /> {popCar.steering}
                            </p>
                            <p className="flex items-center gap-1">
                                <FaUsers /> {popCar.capacity} People
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-6">
                        <div>
                            <p className="font-semibold">
                                ${popCar.price}{" "}
                                <span className="text-gray-500">/day</span>
                            </p>
                                {popCar.price1 && (
                            <p className="line-through text-gray-500">
                                ${popCar.price1}
                            </p>
                            )}
                        </div>
                        <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handlePopular(popCar)} 
                        className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                            Details
                        </button>
                    </div>
                </SwiperSlide>
                ))}
            </Swiper>
            )
            :(  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {popCars.map((popCar) => (
                    <div
                        key={popCar.id}
                        style={{backgroundColor:"var(--CarCardbg)"}}
                        className="w-full p-5 rounded-lg relative">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold">{popCar.name}</h3>
                            <GoHeart onClick={()=>addToFav(popCar)} className={`text-xl ${favorites.some((fav)=>fav.id===popCar.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                        </div>
                        <p className="text-gray-500">{popCar.typeCar}</p>
                        <div className="flex flex-col items-center mt-10">
                            <img
                                className="object-contain w-[150px] h-[70px]"
                                src={`http://localhost:1337${
                                popCar.images?.[0]?.formats?.medium?.url ||
                                popCar.images?.[0]?.url
                                }`}
                                alt={popCar.name}
                            />
                            <div className="flex gap-3 lg:text-[10px]  mt-6 text-gray-600">
                                <p className="flex items-center gap-1">
                                    <FaGasPump /> {popCar.gasoline} L
                                </p>
                                <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {popCar.steering}
                                </p>
                                <p className="flex items-center gap-1">
                                    <FaUsers /> {popCar.capacity} People
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mt-6">
                            <div>
                                <p className="font-semibold">
                                    ${popCar.price}{" "}
                                    <span className="text-gray-500">/day</span>
                                </p>
                                    {popCar.price1 && (
                                <p className="line-through text-gray-500">
                                    ${popCar.price1}
                                </p>
                                )}
                            </div>
                            <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handlePopular(popCar)} 
                                className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                Details
                            </button>
                        </div>
                    </div>
                ))}
                </div>)}
        </section>


        {/* Recomendation Cars */}
        <section className="ml-16 mr-16">
            <h2 style={{fontSize:"var(--CategoryfontSize)",
                                    color:"var(--CategoryTextColor)",
                                    fontWeight:"var(--CategoryFontWeight)"
                                    }}  
                className="ml-4 mt-10 mb-10 text-gray-400 font-semibold">
                Recomendation Cars
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {recomCars.map((recomCar) => (
                <div
                    key={recomCar.id}
                    style={{backgroundColor:"var(--CarCardbg)"}}
                    className="w-full p-5 rounded-lg relative">
                    <div className="flex justify-between items-center">
                        <h3 className="font-bold">{recomCar.name}</h3>
                        <GoHeart onClick={()=>addToFav(recomCar)} className={`text-xl ${favorites.some((fav)=>fav.id===recomCar.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                    </div>
                    <p className="text-gray-500">{recomCar.typeCar}</p>
                    <div>
                        <div className="flex sm:flex-col items-center mt-10">
                            <img
                            className="object-contain w-[180px] h-[70px]"
                            src={`http://localhost:1337${
                            recomCar.images?.[0]?.formats?.medium?.url ||
                            recomCar.images?.[0]?.url
                            }`}
                            alt={recomCar.name}
                            />
                            <div className="flex gap-3 flex-col text-[15px] lg:text-[11px] sm:flex-row mt-6 text-gray-600">
                                <p className="flex items-center gap-1">
                                    <FaGasPump /> {recomCar.gasoline} L
                                </p>
                                <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {recomCar.steering}
                                </p>
                                <p className="flex items-center gap-1">
                                    <FaUsers /> {recomCar.capacity} People
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between items-center mt-6">
                        <div>
                            <p className="font-semibold">
                                ${recomCar.price}{" "}
                                <span className="text-gray-500">/day</span>
                            </p>
                            {recomCar.price1 && (
                            <p className="line-through text-gray-500">
                                ${recomCar.price1}
                            </p>
                            )}
                        </div>
                        <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleRecom(recomCar)} 
                        className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                            Details
                        </button>
                    </div>
                </div>
                ))}
            </div>
        </section>

        {/* Show More Section */}
        <section className="flex flex-col items-center mb-30">
            <button
                onClick={handleDisplay}
                className="bg-blue-800 text-white p-3 rounded-lg mt-14 mb-14 cursor-pointer hover:bg-blue-600">
                {showContent ? "Show less cars" : "Show more cars"}
            </button>

            {showContent && (
                <div className="flex flex-col gap-10 w-full px-16">
                {/* Luxury Cars */}
                    <div>
                        <h2 style={{fontSize:"var(--CategoryfontSize)",
                                    color:"var(--CategoryTextColor)",
                                    fontWeight:"var(--CategoryFontWeight)",
                                    }}   
                        className="ml-4 mt-10 mb-10">
                            Luxury Cars
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {luxuryCars.map((luxuryCar) => (
                            <div
                                key={luxuryCar.id}
                                style={{backgroundColor:"var(--CarCardbg)"}}
                                className="w-full p-5 rounded-lg">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-bold">{luxuryCar.name}</h3>
                                    <GoHeart onClick={()=>addToFav(luxuryCar)} 
                                    className={`text-xl ${favorites.some((fav)=>fav.id===luxuryCar.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                                </div>
                                <p className="text-gray-500">{luxuryCar.typeCar}</p>
                                <div className="flex sm:flex-col items-center mt-10">
                                    <img
                                        className="object-contain w-[220px] h-[100px]"
                                        src={`http://localhost:1337${
                                        luxuryCar.images?.[0]?.formats?.medium?.url ||
                                        luxuryCar.images?.[0]?.url
                                        }`}
                                        alt={luxuryCar.name}
                                    />
                                    <div className="flex flex-col text-[15px] sm:text-[11px] sm:flex-row gap-3 mt-6 text-gray-600">
                                        <p className="flex items-center gap-1">
                                            <FaGasPump /> {luxuryCar.gasoline} L
                                        </p>
                                        <p className="flex items-center gap-1">
                                            <GiSteeringWheel /> {luxuryCar.steering}
                                        </p>
                                        <p className="flex items-center gap-1">
                                            <FaUsers /> {luxuryCar.capacity} People
                                        </p>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center mt-6">
                                    <div>
                                        <p className="font-semibold">
                                            ${luxuryCar.price}{" "}
                                            <span className="text-gray-500">/day</span>
                                        </p>
                                            {luxuryCar.price1 && (
                                        <p className="line-through text-gray-500">
                                            ${luxuryCar.price1}
                                        </p>
                                        )}
                                    </div>
                                    <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleLuxury(luxuryCar)} 
                                    className="carCardBtnHover cursor-pointer  px-4 py-2 rounded-lg">
                                        Details
                                    </button>
                                </div>
                            </div>
                            ))}
                        </div>
                    </div>

                {/* Electric Cars */}
                <div>
                    <h2 style={{fontSize:"var(--CategoryfontSize)",
                                    color:"var(--CategoryTextColor)",
                                    fontWeight:"var(--CategoryFontWeight)"
                                }}   
                        className="ml-4 mt-10 mb-10 text-gray-400 font-semibold">
                        Electric Cars
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {electricCars.map((electricCar) => (
                        <div
                            key={electricCar.id}
                            style={{backgroundColor:"var(--CarCardbg)"}}
                            className="w-full p-5 rounded-lg">
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{electricCar.name}</h3>
                                <GoHeart onClick={()=>addToFav(electricCar)} className={`text-xl ${favorites.some((fav)=>fav.id===electricCar.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{electricCar.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                    className="object-contain w-[200px] h-[100px]"
                                    src={`http://localhost:1337${
                                    electricCar.images?.[0]?.formats?.medium?.url ||
                                    electricCar.images?.[0]?.url
                                    }`}
                                    alt={electricCar.name}
                                />
                                <div className="flex gap-3 text-[15px] sm:text-[11px] flex-col sm:flex-row mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                        <FaGasPump /> {electricCar.battery} kW/h
                                    </p>
                                    <p className="flex items-center gap-1">
                                        <GiSteeringWheel /> {electricCar.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                        <FaUsers /> {electricCar.capacity} People
                                    </p>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${electricCar.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                        {electricCar.price1 && (
                                    <p className="line-through text-gray-500">
                                        ${electricCar.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleElectric(electricCar)} 
                                    className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                    Details
                                </button>
                            </div>
                        </div>
                        ))}
                    </div>
                </div>
            </div>
        )}
        </section>
        <Footer />
        </>
    );
}
