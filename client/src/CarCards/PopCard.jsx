import { GoHeart } from "react-icons/go";
import { FaGasPump, FaUsers } from "react-icons/fa";
import { GiSteeringWheel } from "react-icons/gi";
import { useNavigate } from "react-router";
import { useCarctx } from "../Context/CarContext";

export default function PopCard({ car }) {
    const navigate = useNavigate();
    const {favorites,addToFav,setShowNotification,addToPaymentItem}=useCarctx();
    if (!car) return null; 
                const handlePayment=()=>{
                        localStorage.setItem("selectedCar",JSON.stringify(car));

                        navigate(`/payment/${car.id}`,{state:{car}});
                    };
                    const handleAll=()=>{
                        addToPaymentItem(car);
                        setShowNotification(true);
                        handlePayment();
                    };

    return (
    <div style={{backgroundColor:"var(--CarCardbg)"}} className="w-full p-5 rounded-lg relative">
        <div className="flex justify-between items-center">
            <h3 className="font-bold">{car.name}</h3>
            <GoHeart onClick={()=>addToFav(car)} className={`text-xl ${favorites.some((fav)=>fav.id===car.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
        </div>
        <p className="text-gray-500">{car.typeCar}</p>
        <div className="flex sm:flex-col items-center mt-10">
            <img
            className="object-contain w-[180px] h-[70px]"
            src={`http://localhost:1337${
            car.images?.[0]?.formats?.medium?.url || car.images?.[0]?.url || '/fallback.jpg'
            }`}
            alt={car.name}
            />
            <div className="flex gap-3 flex-col text-[15px] lg:text-[11px] sm:flex-row mt-6 text-gray-600">
                <p className="flex items-center gap-1"><FaGasPump /> {car.gasoline ? car.gasoline+"L":car.battery+"Kw/h"}</p>
                <p className="flex items-center gap-1"><GiSteeringWheel /> {car.steering}</p>
                <p className="flex items-center gap-1"><FaUsers /> {car.capacity} People</p>
            </div>
        </div>
        <div className="flex justify-between items-center mt-6">
            <div>
                <p className="font-semibold">${car.price} <span className="text-gray-500">/day</span></p>
                {car.price1 && <p className="line-through text-gray-500">${car.price1}</p>}
            </div>
            <button style={{color:"var(--CarBtntxtColor)"}} onClick={()=>handleAll()} className="carCardBtnHover cursor-pointer px-4 py-2 rounded-lg">
                Rent Now
            </button>
        </div>
    </div>
    );
}
