import { useCarctx } from "../Context/CarContext";
import { FaGasPump, FaUsers } from "react-icons/fa";
import { GiSteeringWheel } from "react-icons/gi";
import { GoHeart } from "react-icons/go";

export default function FavoritesLayout({favorite}){
        const {favorites,addToFav}=useCarctx();

    return(
    <>
        {favorites.map((favorite)=>(
                <div key={favorite.id} style={{backgroundColor:"var(--CarCardbg)"}}>
                    <div className="w-full bg-white p-5 rounded-lg relative">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold">{favorite.name}</h3>
                            <GoHeart onClick={()=>addToFav(favorite)} 
                            className={`text-xl ${favorites.some((fav)=>fav.id===favorite.id) ? "cursor-pointer text-red-500":"cursor-pointer text-gray-200"}`} />
                        </div>
                        <p className="text-gray-500">{favorite.typeCar}</p>
                        <div className="flex flex-col items-center mt-10">
                            <img
                                className="object-contain w-[150px] h-[70px]"
                                src={`http://localhost:1337${
                                favorite.images?.[0]?.formats?.medium?.url ||
                                favorite.images?.[0]?.url
                                }`}
                                alt={favorite.name}
                            />
                            <div className="flex gap-3 lg:text-[10px]  mt-6 text-gray-600">
                                <p className="flex items-center gap-1">
                                    <FaGasPump /> {favorite.gasoline} L
                                </p>
                                <p className="flex items-center gap-1">
                                    <GiSteeringWheel /> {favorite.steering}
                                </p>
                                <p className="flex items-center gap-1">
                                    <FaUsers /> {favorite.capacity} People
                                </p>
                            </div>
                        </div>
        
                        <div className="flex justify-between items-center mt-6">
                            <div>
                                <p className="font-semibold">
                                    ${favorite.price}{" "}
                                    <span className="text-gray-500">/day</span>
                                </p>
                                {favorite.price1 && (
                                <p className="line-through text-gray-500">
                                    ${favorite.price1}
                                </p>
                                )}
                            </div>
                            <button style={{color:"var(--CarBtntxtColor)"}} 
                                className="carCardBtnHover cursor-pointer  px-4 py-2 rounded-lg">
                                Rent Now
                            </button>
                        </div>
                    </div>
                </div>))}
    </>);
}