import Header from "../components/Header";
import Footer from "../components/Footer";
import PickDrop from "../components/PickDrop";
import { useCarctx } from "../Context/CarContext";
import { FaGasPump, FaUsers } from "react-icons/fa";
import { GiSteeringWheel } from "react-icons/gi";
import { GoHeart } from "react-icons/go";
import {useState} from "react";
import { Link } from "react-router";
import Filters from "../Filters/Filters";
export default function Category()
{
    const {filteredCars,filteredCapacity,filteredPrice,favorites,addToFav}=useCarctx();
        const [showCars,setShowCars]=useState(false);
        

        const handleShowCars=()=>{
            setShowCars(prev=>!prev);
        };
        
    return(
    <div className="flex flex-col min-h-screen relative">
        <Header Picture="absolute -top-34 right-9  sm:relative sm:-top-12 sm:right-2 md:relative md:right-0 md:top-0" 
                Burger="text-gray-500 max-w-200 flex-grow-9 md:hidden lg:hidden"
                FilterInput="flex flex-row relative mt-4 flex-grow-4 sm:pr-0 md:flex md:relative md:ml-12 md:mt-0"/>
            <div className="flex justify-start items-start">
                {/*Sidebar Filters*/}
                <Filters FilterWidth="mt-2 w-[360px] sticky top-0 hidden lg:block rounded-tr-lg rounded-br-lg  bg-white"/>
                {/*Cars Display*/}
                <div className="flex gap-5 flex-col">
                    <Link to="/carRent"><div className="mx-auto flex mt-5"><button className="cursor-pointer bg-blue-800 text-white hover:bg-blue-700 px-4 py-2 w-[200px] mx-auto mb-6 rounded-lg">
                        Go back to Car Rent
                        </button></div>
                    </Link>
                    <PickDrop classes="flex justify-center relative flex-col mt-10 gap-5 items-center md:flex-row md:justify-center md:items-center md:w-full"/>
                    <div className="ml-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-6 mb-12 gap-5 mr-12">
                        {filteredCars.map(type => (
                        <div key={type.id} 
                        style={{backgroundColor:"var(--CarCardbg)"}} className={type.isSelected ? "block w-full p-5 rounded-lg relative" : "hidden"}>
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{type.name}</h3>
                                <GoHeart onClick={()=>addToFav(type)} className={`text-xl ${favorites.some((fav)=>fav.id===type.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{type.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                className="object-contain w-[180px] h-[70px]"
                                src={`http://localhost:1337${
                                type.images?.[0]?.formats?.medium?.url ||
                                type.images?.[0]?.url
                                }`}
                                alt={type.name}
                                />
                                <div className="flex gap-3 flex-col sm:flex-row lg:text-[10px]  mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                    <FaGasPump /> {type.gasoline} L
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {type.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <FaUsers /> {type.capacity} People
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${type.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                    {type.price1 && (
                                    <p className="line-through text-gray-500">
                                    ${type.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} 
                                className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                Rent Now
                                </button>
                            </div>
                        </div>
                        ))}
                    </div>
                <div className="ml-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-6 mb-12 gap-5 mr-12">
                        {filteredPrice.map(price => (
                        <div key={price.id}
                        style={{backgroundColor:"var(--CarCardbg)"}} className="block w-full p-5 rounded-lg relative">
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{price.name}</h3>
                                <GoHeart onClick={()=>addToFav(price)} className={`text-xl ${favorites.some((fav)=>fav.id===price.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{price.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                className="object-contain w-[180px] h-[70px]"
                                src={`http://localhost:1337${
                                price.images?.[0]?.formats?.medium?.url ||
                                price.images?.[0]?.url
                                }`}
                                alt={price.name}
                                />
                                <div className="flex gap-3 flex-col sm:flex-row lg:text-[10px]  mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                    <FaGasPump /> {price.gasoline} L
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {price.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <FaUsers /> {price.capacity} People
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${price.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                    {price.price1 && (
                                    <p className="line-through text-gray-500">
                                    ${price.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} className="carCardBtnHover cursor-pointer  px-4 py-2 rounded-lg">
                                Rent Now
                                </button>
                            </div>
                        </div>
                        ))}
                    </div>
                <div className="flex justify-center flex-col items-center">
                    {filteredCapacity.some(capacity => capacity.isSelectedCapacity) &&( <button onClick={handleShowCars} className="bg-blue-800 w-[200px] mt-5 mb-12  text-white p-3 rounded-lg cursor-pointer hover:bg-blue-600">
                            {showCars ? "Show less cars":"Show more cars"}
                    </button>)}
                    </div>
                    {showCars && ( <div className="ml-16 mt-17 grid gap-5 md:grid-cols-2 lg:grid-cols-3 mb-12 gap-5 mr-12">
                        {filteredCapacity.filter(capacity=>capacity.isSelectedCapacity).map(capacity => (
                        <div key={capacity.id}
                        style={{backgroundColor:"var(--CarCardbg)"}} className="block w-full p-5 rounded-lg relative">
                            <div className="flex justify-between items-center">
                                <h3 className="font-bold">{capacity.name}</h3>
                                <GoHeart onClick={()=>addToFav(capacity)} className={`text-xl ${favorites.some((fav)=>fav.id===capacity.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                            </div>
                            <p className="text-gray-500">{capacity.typeCar}</p>
                            <div className="flex sm:flex-col items-center mt-10">
                                <img
                                className="object-contain w-[180px] h-[70px]"
                                src={`http://localhost:1337${
                                capacity.images?.[0]?.formats?.medium?.url ||
                                capacity.images?.[0]?.url
                                }`}
                                alt={capacity.name}
                                />
                                <div className="flex gap-3 flex-col sm:flex-row  lg:text-[10px]  mt-6 text-gray-600">
                                    <p className="flex items-center gap-1">
                                    <FaGasPump /> {capacity.gasoline} L
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {capacity.steering}
                                    </p>
                                    <p className="flex items-center gap-1">
                                    <FaUsers /> {capacity.capacity} People
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6">
                                <div>
                                    <p className="font-semibold">
                                        ${capacity.price}{" "}
                                        <span className="text-gray-500">/day</span>
                                    </p>
                                    {capacity.price1 && (
                                    <p className="line-through text-gray-500">
                                    ${capacity.price1}
                                    </p>
                                    )}
                                </div>
                                <button style={{color:"var(--CarBtntxtColor)"}} className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                                Rent Now
                                </button>
                            </div>
                        </div>
                        ))}
                    </div>
                    
                )}     
                    </div>
            </div>
        <Footer />
    </div>)
}