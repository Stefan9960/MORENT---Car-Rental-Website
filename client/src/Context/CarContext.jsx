import { createContext, useState, useEffect, useContext,useMemo } from "react";
import axios from "axios";

const Carctx = createContext();

export const CarctxProvider = ({ children }) => {
    const [popCars, setPopCars] = useState([]);  ///Popular Cars Category
    const [recomCars, setRecomCars] = useState([]);  ///Recomendation Cars Category
    const [luxuryCars, setLuxuryCars] = useState([]);  ///Luxury Cars Category
    const [electricCars, setElectricCars] = useState([]);    ///Electric Cars Category
    const [typeCounts, setTypeCounts] = useState({});    ///Type Counts for Category Page
    const [capacityCounts,setCapacityCounts]=useState({});  ///Capacity Counts for Category Page
    const [selectedType,setSelectedType]=useState([]);   ////State for Category Page Type Filter
    const [selectedCapacity,setSelectedCapacity]=useState([]);    ///State for Category Page Capacity Filter
    const [allCars,setAllCars]=useState([]);   ////All Cars from all Categories
    const [track,setTrack]=useState(0);  ///State for Category Page Filters
    const [typeCountsDetails,setTypeCountsDetails]=useState({});  // //Details Page Counts
    const [capacityCountsDetails,setTypeCapacityDetails]=useState({});   ///Details Page Counts
    const [selectedDetailsType,setSelectedDetailsType]=useState([]);    ////State for Details Page Type Filter
    const [selectedDetailsCapacity,setSelectedDetailsCapacity]=useState([]);    ////State for Details Page Capacity Filter
    const [trackDetails,setTrackDetails]=useState(0);     ///State for Details Page Filters
    const [recomCarsblock,setRecomCarsBlock]=useState([]);   ////Data for Details Page
    const [favorites,setFavorites]=useState([]);   ///State for Favorites
    const [showNotification,setShowNotification]=useState(false);   ////State for Payment Notification
    const [item,setItem]=useState([]);     ////State for Payment Item Details
    const [transacted,setTransacted]=useState([]); ///State for Transacted Items
    const [toggleIcon, setToggleIcon] = useState(() => {
    // read from localStorage initially
    const stored = localStorage.getItem("darkMode");
    return stored ? JSON.parse(stored) : true; // default true = light
    });


    useEffect(() => {
    Promise.all([
        axios.get("http://localhost:1337/api/popular-cars?populate=images"),
        axios.get("http://localhost:1337/api/recomendation-cars?populate=images"),
        axios.get("http://localhost:1337/api/luxury-cars?populate=images"),
        axios.get("http://localhost:1337/api/electric-cars?populate=images"),
    ])
        .then(([pop, rec, lux, elec]) => {
        //data from all Categories
        const combinedCars = [
            ...pop.data.data,
            ...rec.data.data,
            ...lux.data.data,
            ...elec.data.data,
        ];

        ///Counts of all categories for typeCar
        const counts = combinedCars.reduce((acc, car) => {
            const type = car?.typeCar;
            acc[type || "Unknown"] = (acc[type || "Unknown"] || 0) + 1;
            return acc;
        }, {});
        ///Counts of all categories for capacity
        const capCounts =combinedCars.reduce((acc, car) => {
            const cap = car?.capacity || "Unknown";
            acc[cap] = (acc[cap] || 0) + 1;
            return acc;
        }, {});
        ////data for Details Page about Recomendation Cars
        const recomendationCars =[...rec.data.data];
        ////Counts for typeCar from Recomnedation Cars Category
        const detailsTypeCounts=recomendationCars.reduce((acc,car)=>{
            const detailTypeCounts = car?.typeCar || "Unknown";
            acc[detailTypeCounts] = (acc[detailTypeCounts] || 0) +1;
            return acc;
        },[]);
        ////Counts for Capcity from Recomnedation Cars Category
        const detailsCapacityCounts=recomendationCars.reduce((acc,car)=>{
            const detailCapacityCounts = car?.typeCar || "Unknown";
            acc[detailCapacityCounts] = (acc[detailCapacityCounts] || 0) +1;
            return acc;
        },[]);
        setTypeCountsDetails(detailsTypeCounts);
        setTypeCapacityDetails(detailsCapacityCounts);
        setTypeCounts(counts);
        setCapacityCounts(capCounts);
        setPopCars(pop.data.data);
        setRecomCars(rec.data.data);
        setLuxuryCars(lux.data.data);
        setElectricCars(elec.data.data);
        setAllCars(combinedCars);
        setRecomCarsBlock(recomendationCars);
        })
        .catch((error) => console.log("Failed to fetch data:", error));
    }, []);

        ////Filter by Type[Category Page]
        const handleCheckBoxChange=(type)=>{
    setSelectedType(prev=>prev.includes(type) ? prev.filter(t=>t!==type):[...prev,type]);
    };
        
        const filteredCars = useMemo(() => 
            allCars.map(car => ({
            ...car,
            isSelected: selectedType.includes((car.typeCar || "").trim()),
        })),
        [allCars, selectedType]
);
        ////Filter by Capacity[Category Page]
        const handleCapacityChange=(capacity)=>{
            const capNum=Number(capacity);
    setSelectedCapacity(prev=>prev.includes(capNum) ? prev.filter(cap=>cap!==capNum):[...prev,capNum]);
    };
        const filteredCapacity = useMemo(() => 
            (allCars || []).map(car => ({
            ...car,
            isSelectedCapacity: selectedCapacity.includes(Number(car.capacity ?? 0)),
        })),
        [allCars, selectedCapacity]
);
        /////Filter by Price[Category page Filters]
        const filteredPrice = useMemo(() => 
            allCars.filter(car => car.price <= track),
            [allCars, track]
            );
        
        ////Filter by Type[Details Page]
        const handleCheckBoxTypeDetails=(type)=>{
    setSelectedDetailsType(prev=>prev.includes(type) ? prev.filter(t=>t!==type):[...prev,type]);
    };
        
        const filteredCarsTDetails = useMemo(() => 
            recomCarsblock.map(car => ({
            ...car,
            isTypeDetails: selectedDetailsType.includes((car.typeCar || "").trim()),
        })),
        [recomCarsblock, selectedDetailsType]
);    
        ////Filter by Capacity[Details Page]
        const handleCheckBoxCapDetails=(capacity)=>{
            const capNumDetails=Number(capacity);
    setSelectedDetailsCapacity(prev=>prev.includes(capNumDetails) ? prev.filter(cap=>cap!==capNumDetails):[...prev,capNumDetails]);
    };
        const filteredCarsCDetails = useMemo(() => 
            (recomCarsblock || []).map(car => ({
            ...car,
            isCapacityDetails: selectedDetailsCapacity.includes(Number(car.capacity ?? 0)),
        })),
        [recomCarsblock, selectedDetailsCapacity]
);

    /////Filter by Price[Details page Filters]
        const filteredPriceDetails = useMemo(() => 
            recomCarsblock.filter(car => car.price <= trackDetails),
            [recomCarsblock, trackDetails]
            );

    ////Add to Favorites
    const addToFav = (item) => {
    setFavorites(prev => {
        const isFavorite = prev.some(i => i.id === item.id);
        const updated = isFavorite
            ? prev.filter(i => i.id !== item.id)  // remove
            : [...prev, item];                    // add
        localStorage.setItem("favorites", JSON.stringify(updated));
        return updated;
    });
};

            ///Retrieve from favorites
            useEffect(()=>{
                const stored = localStorage.getItem("favorites");
                if(stored)
                {
                    setFavorites(JSON.parse(stored));
                }
            },[]);  

            ///Add item to Payment Notification
            const addToPaymentItem=(newItem)=>{
                setItem(newItem);
                localStorage.setItem("paymentItem",JSON.stringify(newItem));
            };


            ///Retrive item from Payment Notification
            useEffect(()=>{
                const storedItem=localStorage.getItem("paymentItem");
                if(storedItem)
                {
                    setItem(JSON.parse(storedItem));
                }
            },[]);

            ////Add to Transacted Items
    const addToTransacted = (item) => {
    setTransacted(prev => {
        const isTransacted = prev.some(i => i.id === item.id);
        const updated = isTransacted
            ? prev.filter(i => i.id !== item.id)  // remove
            : [...prev, item];                    // add
        localStorage.setItem("transactions", JSON.stringify(updated));
        return updated;
    });
};
            ///Retrieve from Transacted Items
            useEffect(()=>{
                const stored = localStorage.getItem("transactions");
                if(stored)
                {
                    setTransacted(JSON.parse(stored));
                }
            },[]);  
            
            
            const toggleParent2 = () => {
    setToggleIcon(prev => {
    const newValue = !prev;
    localStorage.setItem("darkMode", JSON.stringify(newValue));
    return newValue;
    });
    };


    return (
    <Carctx.Provider
        value={{
        typeCounts,
        capacityCounts,
        selectedType,
        filteredCars,
        handleCheckBoxChange,
        popCars,
        recomCars,
        luxuryCars,
        electricCars,
        handleCapacityChange,
        filteredCapacity,
        selectedCapacity,
        filteredPrice,
        track,
        setTrack,
        typeCountsDetails,
        capacityCountsDetails,
        handleCheckBoxTypeDetails,
        handleCheckBoxCapDetails,
        filteredCarsTDetails,
        filteredCarsCDetails,
        filteredPriceDetails,
        trackDetails,
        setTrackDetails,
        selectedDetailsType,
        selectedDetailsCapacity,
        addToFav,
        favorites,
        showNotification,setShowNotification,
        item,addToPaymentItem,
        addToTransacted,
        transacted,
        toggleIcon,toggleParent2,

        }}
    >
        {children}
    </Carctx.Provider>
    );
};

export const useCarctx = () => useContext(Carctx);
