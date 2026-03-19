import { useParams, useLocation } from "react-router";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import DetailsFilters from "../Filters/DetailsFilters";
import axios from "axios";
import SwiperSlider from "../Silder/SwiperSlider";
import { GoHeart } from "react-icons/go";
import { IoIosStarOutline } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";
import { useCarctx } from "../Context/CarContext";
import PopCard from "../CarCards/PopCard";
import { FaGasPump, FaUsers } from "react-icons/fa";
import { GiSteeringWheel } from "react-icons/gi";
import {Link} from "react-router";
import "swiper/css";




export default function Details()
{
    const {
        filteredCarsTDetails,
        filteredCarsCDetails,
        filteredPriceDetails,addToFav,favorites,
        setShowNotification,addToPaymentItem}=useCarctx();
    const { id, collection } = useParams(); 
    const { state } = useLocation();
    const { car: initialCar, collection: initialCollection } = state || {};
    const [car, setCar] = useState(initialCar || null);
    const [selectedRecom, setSelectedRecom] = useState(null);
    const [selectedPop, setSelectedPop] = useState(null);
    const [selectedLuxury, setSelectedLuxury] = useState(null);
    const [selectedElectric, setSelectedElectric] = useState(null);
    const [showFullRecent,setShowFullRecent]=useState(false);
    const [showSections, setShowSections] = useState({
        type: false,
        capacity: false,
        price: false,
        });

    const [isRecentMobile,setIsRecentMobile]=useState(false);
    const navigate=useNavigate();

    ////Handle Slider for Recent Cars on Mobile
    useEffect(()=>{
        const handleResize=()=>{
            setIsRecentMobile(window.innerWidth <= 768);
        };
        handleResize();
        window.addEventListener("resize",handleResize);
        return()=>window.removeEventListener("resize",handleResize);
    },[]);
    
    const toggleAllSections = () => {
        setShowSections(prev => ({
    type: !prev.type,
    capacity: !prev.capacity,
    price: !prev.price,
    }));
};

    ///Show full Recent Cars Cards/Hide partially Recent Cars
    const handleShowRecent=()=>{
        setShowFullRecent(prev=>!prev);
    };

    ////Extract information from API using a general url to extract more categories
    useEffect(() => {
    if (!car) {
        const fetchCollection = collection || initialCollection;

        axios
            .get(`http://localhost:1337/api/${fetchCollection}/${id}?populate=images`)
            .then(res => setCar(res.data.data))
            .catch(err => console.error(err));
            }
                    }, [id, collection, car, initialCollection]);

                    const handlePayment=()=>{
                        localStorage.setItem("selectedCar",JSON.stringify(car));

                        navigate(`/payment/${car.id}`,{state:{car}});
                    };

    ///Show a Loading message if car does not exist
    if (!car) return <p>Loading...</p>;

    ////Extract Recomendention Car saved in localStorage for Recent Cars
    useEffect(() => {
        const stored = localStorage.getItem("selectedRecom");
            if (stored) {
        const parsed = JSON.parse(stored);
        setSelectedRecom(parsed);
    }
    }, []);

    ////Extract Popular Car saved in localStorage for Recent Cars
    useEffect(()=>{
        const storedPop = localStorage.getItem("selectedPop");
            if(storedPop){
        const parsedPop = JSON.parse(storedPop);
        setSelectedPop(parsedPop);
            }
    },[]);
    
    ////Extract Luxury Car saved in localStorage for Recent Cars
    useEffect(()=>{
        const storedLuxury = localStorage.getItem("selectedLuxury");
            if(storedLuxury){
        const parsedLuxury = JSON.parse(storedLuxury);
        setSelectedLuxury(parsedLuxury);
            }
    },[]);

    ////Extract Electric Car saved in localStorage for Recent Cars
    useEffect(()=>{
        const storedElectric = localStorage.getItem("selectedElectric");
            if(storedElectric){
        const parsedElectric = JSON.parse(storedElectric);
        setSelectedElectric(parsedElectric);
            }
    },[]);

    const sliced=(
        <>
        {filteredCarsTDetails.slice(0,3).map(typeDetail => (
                        <div key={typeDetail.id} style={{backgroundColor:"var(--CarCardbg)"}} 
                            className={typeDetail.isTypeDetails ? "block w-full p-5 rounded-lg relative" : "hidden"}>
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{typeDetail.name}</h3>
                                <GoHeart onClick={()=>addToFav(typeDetail)} className={`text-xl ${favorites.some((fav)=>fav.id===typeDetail.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{typeDetail.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                className="object-contain w-[180px] h-[70px]"
                                src={`http://localhost:1337${
                                typeDetail.images?.[0]?.formats?.medium?.url ||
                                typeDetail.images?.[0]?.url
                                }`}
                                alt={typeDetail.name}
                                />
                                <div className="flex gap-3 flex-col sm:flex-row lg:text-[10px]  mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                    <FaGasPump /> {typeDetail.gasoline} L
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {typeDetail.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <FaUsers /> {typeDetail.capacity} People
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${typeDetail.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                    {typeDetail.price1 && (
                                    <p className="line-through text-gray-500">
                                    ${typeDetail.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleRentNow(typeDetail)} 
                                className="carCardBtnHover cursor-pointer  px-4 py-2 rounded-lg">
                                Rent Now
                                </button>
                            </div>
                        </div>
                        ))}
        </>
    );
    const notSliced=(
        <>
        {filteredCarsTDetails.map(typeDetail => (
                        <div key={typeDetail.id} style={{backgroundColor:"var(--CarCardbg)"}} 
                            className={typeDetail.isTypeDetails ? "block w-full p-5 rounded-lg relative" : "hidden"}>
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{typeDetail.name}</h3>
                                <GoHeart onClick={()=>addToFav(typeDetail.id)} className={`text-xl ${favorites.some((fav)=>fav.id===typeDetail.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{typeDetail.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                className="object-contain w-[180px] h-[70px]"
                                src={`http://localhost:1337${
                                typeDetail.images?.[0]?.formats?.medium?.url ||
                                typeDetail.images?.[0]?.url
                                }`}
                                alt={typeDetail.name}
                                />
                                <div className="flex gap-3 flex-col sm:flex-row lg:text-[10px]  mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                    <FaGasPump /> {typeDetail.gasoline} L
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {typeDetail.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <FaUsers /> {typeDetail.capacity} People
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${typeDetail.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                    {typeDetail.price1 && (
                                    <p className="line-through text-gray-500">
                                    ${typeDetail.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleRentNow(typeDetail)} 
                                    className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                Rent Now
                                </button>
                            </div>
                        </div>
                        ))}
        </>
    );

    const slicedCapacity=(
        <>
        {filteredCarsCDetails.slice(0,3).map(capDetail => (
                        <div key={capDetail.id} style={{backgroundColor:"var(--CarCardbg)"}}  
                            className={capDetail.isCapacityDetails ? "block w-full p-5 rounded-lg relative" : "hidden"}>
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{capDetail.name}</h3>
                                <GoHeart onClick={()=>addToFav(capDetail)} className={`text-xl ${favorites.some((fav)=>fav.id===capDetail.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{capDetail.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                className="object-contain w-[180px] h-[70px]"
                                src={`http://localhost:1337${
                                capDetail.images?.[0]?.formats?.medium?.url ||
                                capDetail.images?.[0]?.url
                                }`}
                                alt={capDetail.name}
                                />
                                <div className="flex gap-3 flex-col sm:flex-row lg:text-[10px]  mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                    <FaGasPump /> {capDetail.gasoline} L
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {capDetail.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <FaUsers /> {capDetail.capacity} People
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${capDetail.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                    {capDetail.price1 && (
                                    <p className="line-through text-gray-500">
                                    ${capDetail.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleRentNow(capDetail)} 
                                    className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                Rent Now
                                </button>
                            </div>
                        </div>
                        ))}
        </>
    );

    const notSlicedCapacity=(
        <>
        {filteredCarsCDetails.map(capDetail => (
                        <div key={capDetail.id}style={{backgroundColor:"var(--CarCardbg)"}}  
                            className={capDetail.isCapacityDetails ? "block w-full p-5 rounded-lg relative" : "hidden"}>
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{capDetail.name}</h3>
                                <GoHeart onClick={()=>addToFav(typeDetail.id)} className={`text-xl ${favorites.some((fav)=>fav.id===capDetail.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{capDetail.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                className="object-contain w-[180px] h-[70px]"
                                src={`http://localhost:1337${
                                capDetail.images?.[0]?.formats?.medium?.url ||
                                capDetail.images?.[0]?.url
                                }`}
                                alt={capDetail.name}
                                />
                                <div className="flex gap-3 flex-col sm:flex-row lg:text-[10px]  mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                    <FaGasPump /> {capDetail.gasoline} L
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {capDetail.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <FaUsers /> {capDetail.capacity} People
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${capDetail.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                    {capDetail.price1 && (
                                    <p className="line-through text-gray-500">
                                    ${capDetail.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleRentNow(capDetail)} 
                                    className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                Rent Now
                                </button>
                            </div>
                        </div>
                        ))}
        </>
    );
    const slicedPrice=(
        <>
        {filteredPriceDetails.slice(0,3).map(priceDetail => (
                        <div key={priceDetail.id} style={{backgroundColor:"var(--CarCardbg)"}}  className={"w-full p-5 rounded-lg relative"}>
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{priceDetail.name}</h3>
                                <GoHeart onClick={()=>addToFav(typeDetail.id)} className={`text-xl ${favorites.some((fav)=>fav.id===priceDetail.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{priceDetail.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                className="object-contain w-[180px] h-[70px]"
                                src={`http://localhost:1337${
                                priceDetail.images?.[0]?.formats?.medium?.url ||
                                priceDetail.images?.[0]?.url
                                }`}
                                alt={priceDetail.name}
                                />
                                <div className="flex gap-3 flex-col sm:flex-row lg:text-[10px]  mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                    <FaGasPump /> {priceDetail.gasoline} L
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {priceDetail.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <FaUsers /> {priceDetail.capacity} People
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${priceDetail.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                    {priceDetail.price1 && (
                                    <p className="line-through text-gray-500">
                                    ${priceDetail.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleRentNow(priceDetail)} 
                                    className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                Rent Now
                                </button>
                            </div>
                        </div>
                        ))}
        </>
    );

    const notSlicedPrice=(
        <>
        {filteredPriceDetails.map(priceDetail => (
                        <div key={priceDetail.id} style={{backgroundColor:"var(--CarCardbg)"}} className={"w-full p-5 rounded-lg relative"}>
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{priceDetail.name}</h3>
                                <GoHeart onClick={()=>addToFav(typeDetail.id)} className={`text-xl ${favorites.some((fav)=>fav.id===priceDetail.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{priceDetail.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                className="object-contain w-[180px] h-[70px]"
                                src={`http://localhost:1337${
                                priceDetail.images?.[0]?.formats?.medium?.url ||
                                priceDetail.images?.[0]?.url
                                }`}
                                alt={priceDetail.name}
                                />
                                <div className="flex gap-3 flex-col sm:flex-row lg:text-[10px]  mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                    <FaGasPump /> {priceDetail.gasoline} L
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {priceDetail.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <FaUsers /> {priceDetail.capacity} People
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${priceDetail.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                    {priceDetail.price1 && (
                                    <p className="line-through text-gray-500">
                                    ${priceDetail.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleRentNow(priceDetail)} 
                                    className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                Rent Now
                                </button>
                            </div>
                        </div>
                        ))}
        </>
    );
    // Add this function inside Details component
const handleRentNow = (selectedCar) => {
    // Save selected car to context or localStorage
    addToPaymentItem(selectedCar); // if you want to store it in context
    localStorage.setItem("selectedCar", JSON.stringify(selectedCar));

    // Navigate to payment page
    navigate(`/payment/${selectedCar.id}`, { state: { car: selectedCar } });
    setShowNotification(true);
};


        return (
            <>
            <Header Picture="absolute -top-34 right-9  sm:relative sm:-top-12 sm:right-2 md:relative md:right-0 md:top-0" 
                    Burger="text-gray-500 max-w-200 flex-grow-9 md:hidden lg:hidden"
                    FilterInput="flex relative mt-4 flex-grow-1 sm:pr-0 md:flex md:relative md:ml-12 md:mt-0"/>

            <div className="flex flex-none w-full lg:flex-row mr-13 justify-evenly">
                <DetailsFilters FilterWidth="mt-2 flex w-full sticky top-0 hidden lg:block rounded-tr-lg rounded-br-lg  bg-white"/>
                <div className="flex flex-col">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 ml-15 mr-12 items-center gap-2">
                        <SwiperSlider />
                        <div style={{backgroundColor:"var(--DetailInfoBg)"}} className="w-full p-3 mb-34 mt-8 rounded-lg">
                            <h1 className="text-4xl flex justify-between items-center font-semibold">
                                {car.name} 
                                <GoHeart onClick={()=>addToFav(car)} 
                                className={`text-xl ${favorites.some((fav)=>fav.id===car.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </h1>
                            <div className="flex gap-4 mt-4">
                                <IoIosStarOutline 
                                className="text-yellow-500 text-xl" />
                                <IoIosStarOutline 
                                className="text-yellow-500 text-xl" />
                                <IoIosStarOutline 
                                className="text-yellow-500 text-xl" />
                                <IoIosStarOutline 
                                className="text-yellow-500 text-xl" />
                                <IoIosStarOutline 
                                className="text-xl" />
                            </div>
                            <p className="w-full text-[#596680] mt-10">{car.description_eng}</p>
                            <div className="grid grid-cols-1 lg:grid-cols-1.5 self-center gap-3 mt-9" >
                                <span>
                                    <div className="flex text-gray-500">
                                        Type Car 
                                        <p className="text-black pl-2 ml-18">
                                            {car.typeCar}
                                        </p>
                                    </div>
                                    <div className="flex text-gray-500">
                                        Steering 
                                        <p className="text-black pl-2 ml-16">
                                            {car.steering}</p>
                                    </div>
                                </span>
                                <span>
                                    <div className="flex text-gray-500">
                                        Capacity 
                                        <p className="text-black pl-2 ml-17">
                                            {car.capacity} 
                                            People
                                        </p>
                                    </div>
                                    <div className="flex text-gray-500">
                                        Fuel/Energy 
                                        <p className="text-black pl-2 ml-10">
                                            {car.gasoline ? car.gasoline+ "L":car.battery+ "KW/h"}
                                        </p>
                                    </div>
                                </span>
                            </div>
                            <div className="flex justify-between mb-10 mt-15">
                                <div className="flex flex-col">
                                    <div className="flex font-bold justify-end items-end ml-1 text-xl text-black">
                                        ${car.price}/  
                                        <p className="text-gray-500 text-[12px]">
                                            day
                                        </p>
                                    </div>
                                    {car.price1 && (
                                        <p className="line-through text-gray-500">
                                            ${car.price1}
                                        </p>)}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleRentNow(car)} 
                                className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                    Rent Now
                                </button>
                            </div>
                        </div>
                    </div>
                    <Link to="/carRent"><div style={{color:"var(--CarBtntxtColor)"}} className="mx-auto flex">
                        <button className="carCardBtnHover cursor-pointer px-4 py-2 w-[200px] mx-auto mb-6 rounded-lg">
                        Go back to Car Rent
                        </button></div>
                    </Link>
                    <section style={{backgroundColor:"var(--ReviewsBgColor)"}} className="mb-7 ml-15 mr-12 items-center p-5 gap-2 rounded-lg">
                        <h1 className="flex gap-3 font-semibold text-xl">
                            Reviews  
                            <p className="flex justify-center items-center bg-blue-700 w-12 rounded-md text-white">
                                13
                            </p>
                        </h1>
                        <div className="flex flex-row">
                            <div className="mt-7 flex flex-col">
                                <img src="/Profil.png" 
                                    alt="Review 1" 
                                    className="w-10 h-10" />
                                <div className="flex justify-between text-xl">
                                    <p className="font-semibold">Alex Stanton</p>
                                    <p className="text-gray-500">21 July 2022</p>
                                </div>
                                <div className="text-gray-500 flex justify-between">
                                    <p className="mt-2">
                                        CEO at bukalapak
                                    </p>
                                    <p className="flex gap-4 mt-2">
                                        <IoIosStarOutline 
                                        className="text-yellow-500 text-xl" />
                                        <IoIosStarOutline 
                                        className="text-yellow-500 text-xl" />
                                        <IoIosStarOutline 
                                        className="text-yellow-500 text-xl" />
                                        <IoIosStarOutline 
                                        className="text-yellow-500 text-xl" />
                                        <IoIosStarOutline 
                                        className="text-xl" />
                                    </p>
                                </div>
                                <p className="text-gray-500 mt-3">
                                    We are very happy with the service from the MORENT App. Morent has a low price and also a large variety of cars with good and comfortable facilities. In addition, the service provided by the officers is also very friendly and very polite.
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-row">
                            <div className="mt-7 flex flex-col">
                                <img src="/Profil1.png" 
                                    alt="Review 2" 
                                    className="w-10 h-10" />
                                <div className="flex justify-between text-xl">
                                    <p className="font-semibold">Skylar Dias</p>
                                    <p className="text-gray-500">20 July 2022</p>
                                </div>
                                <div className="text-gray-500 flex justify-between">
                                    <p className="mt-2">
                                        CEO at Amazon
                                    </p>
                                    <p className="flex gap-4 mt-2">
                                        <IoIosStarOutline 
                                        className="text-yellow-500 text-xl" />
                                        <IoIosStarOutline 
                                        className="text-yellow-500 text-xl" />
                                        <IoIosStarOutline 
                                        className="text-yellow-500 text-xl" />
                                        <IoIosStarOutline 
                                        className="text-yellow-500 text-xl" />
                                        <IoIosStarOutline 
                                        className="text-xl" />
                                    </p>
                                </div>
                                <p className="text-gray-500 mt-3">
                                We are very happy with the service from the MORENT App. Morent has a low price and also a large variety of cars with good and comfortable facilities. In addition, the service provided by the officers is also very friendly and very polite.
                                </p>
                            </div>
                        </div>
                        <div className="flex justify-center items-center mt-6 mb-4">
                            <button className="text-gray-500 flex justify-center items-center duration-500 ease-in gap-3 bg-white hover:duration-500 ease-in hover:bg-blue-500 cursor-pointer hover:text-white p-2 rounded-lg">Show All <FaChevronDown /></button>
                        </div>
                    </section>
                    <section className="mb-7 ml-15 mr-12 items-center p-5 gap-2 rounded-lg">
                        <div className="flex flex-col">
                            <div className="flex justify-between">
                                <h2 className="text-gray-500 text-[16px] mb-5 font-semibold">Recent Cars</h2>
                                <p onClick={handleShowRecent} className="text-blue-700 cursor-pointer hover:text-blue-600">View all</p>
                            </div>
                            <div className={`grid gap-5 
                                ${isRecentMobile ? 'grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
                                <PopCard car={selectedRecom} />
                                <PopCard car={selectedPop} />
                                <PopCard car={selectedLuxury} />
                                {showFullRecent && <PopCard car={selectedElectric} />}
                            </div>
                        </div>
                        <div className="flex flex-col hidden lg:block">
                            <div className="flex justify-between items-center">
                                <h2 className="text-gray-500 text-[16px] mb-5 mt-5 font-semibold">Recomendation Cars</h2>
                                <p onClick={()=>toggleAllSections()} className="text-blue-700 cursor-pointer hover:text-blue-600">View all</p>
                            </div>
                            <div>
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {showSections.type ? notSliced : sliced}
                                    {showSections.capacity ? notSlicedCapacity : slicedCapacity}
                                    {showSections.price ? notSlicedPrice : slicedPrice}
                                </div>      
                            </div>
                        </div>
                    </section>
                </div>
            </div>
            <Footer />
            </>
                );
}
