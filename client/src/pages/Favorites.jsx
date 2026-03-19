import Header from "../components/Header";
import Footer from "../components/Footer";
import FavoritesLayout from "../favoritesUI/FavoritesLayout";
import { useCarctx } from "../Context/CarContext";

export default function Favorites()
{  
    const {favorites}=useCarctx();

    return(
    <>
    <Header Picture="absolute -top-10 right-9  sm:relative sm:-top-[-2px] sm:right-0 md:relative md:right-0 md:top-0" 
                    Burger="text-gray-500 max-w-200 flex-grow-9 hidden md:hidden lg:hidden"
                    FilterInput="hidden"/>
                    {favorites.length>0 ? <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 m-8 gap-10">
                                <FavoritesLayout favorite={favorites} />
                            </div>:<p className="p-5 text-2xl font-semibold flex justify-center items-center">There are currently no favorites!
                                <img src="/Data.gif" className="w-50 sm:w-100 aspect square" alt="No Data" /></p>}
                            
    <Footer />
    </>);
}