import { FaChevronDown } from "react-icons/fa6";
import { TfiExchangeVertical } from "react-icons/tfi";
import {useState} from "react";

export default function PickDrop({classes})
{
    const [swapped,setSwapped]=useState(false);
    const handleSwap=()=>{
        setSwapped(prev=>!prev);
    };


const objectA=(
        <div className="flex pl-16 pr-12 rounded-2xl">
          {/* Pickup Section */}
            <div style={{backgroundColor:"var(--PickDropbgColor)",
                        boxShadow:"var(--PickDropShadow)"
                        }}  
            className="rounded-xl">
                <div className="flex flex-row pt-5 ml-3 items-center">
                    <input type="radio" defaultChecked className="ml-5 mb-1 accent-blue-600" />
                    <h3 className="ml-2">Pick up</h3>
                </div>
            <div className="flex flex-row p-4 items-start">

            {/* Locations */}
            <div className="flex flex-col px-4 border-r border-gray-200 flex-1">
                <div className="flex items-center gap-2 mb-1">
                <h4 className="text-gray-700 font-medium">Locations</h4>
            </div>

            <div className="flex items-center">
                <input
                type="text"
                placeholder="Search your city"
                className="w-full rounded-md py-1 text-[11px] outline-none placeholder:text-gray-400 focus:bg-gray-200 border-none"
                />
            <FaChevronDown className="ml-3"/>
            </div>
            </div>
    
            {/* Date */}
            <div className="flex flex-col px-4 border-r border-gray-200 flex-1">
                <div className="flex items-center gap-2 mb-1">
                <h4 className="text-gray-700 font-medium">Date</h4>  
            </div>

            <div className="flex items-center">
                <input
                type="text"
                placeholder="Search your date"
                className="w-full rounded-md py-1 text-[11px]  outline-none placeholder:text-gray-400 focus:bg-gray-200 border-none"
                />
            <FaChevronDown className="ml-3"/>
            </div>
            </div>
    
            {/* Time */}
            <div className="flex flex-col px-4 flex-1">
                <div className="flex items-center gap-2 mb-1">
                <h4 className="text-gray-700 font-medium">Time</h4>
            </div>

            <div className="flex items-center">
                <input
                type="text"
                placeholder="Search your time"
                className="w-full rounded-md py-1 text-[11px]  outline-none placeholder:text-gray-400 focus:bg-gray-200 border-none"
                />
            <FaChevronDown className="ml-3"/>
            </div>
            </div>
            </div>
        </div>
</div>
);
const objectB=(
    <div className="flex pl-16 pr-12 rounded-2xl">
          {/* Pickup Section */}
            <div style={{backgroundColor:"var(--PickDropbgColor)",
                        boxShadow:"var(--PickDropShadow)"
                        }} 
                    className="rounded-xl">
                <div className="flex flex-row pt-5 ml-3 items-center">
                    <input type="radio" defaultChecked className="ml-5 mb-1 accent-blue-600" />
                    <h3 className="ml-2">Drop off</h3>
                </div>
            <div className="flex flex-row p-4 items-start">

            {/* Locations */}
            <div className="flex flex-col px-4 border-r border-gray-200 flex-1">
                <div className="flex items-center gap-2 mb-1">
                <h4 className="text-gray-700 font-medium">Locations</h4>
            </div>

            <div className="flex items-center">
                <input
                type="text"
                placeholder="Search your city"
                className="w-full rounded-md py-1 text-[11px] outline-none placeholder:text-gray-400 focus:bg-gray-200 border-none"
                />
            <FaChevronDown className="ml-3"/>
            </div>
            </div>
    
            {/* Date */}
            <div className="flex flex-col px-4 border-r border-gray-200 flex-1">
                <div className="flex items-center gap-2 mb-1">
                <h4 className="text-gray-700 font-medium">Date</h4>  
            </div>

            <div className="flex items-center">
                <input
                type="text"
                placeholder="Search your date"
                className="w-full rounded-md py-1 text-[11px] outline-none placeholder:text-gray-400 focus:bg-gray-200 border-none"
                />
            <FaChevronDown className="ml-3"/>
            </div>
            </div>
    
            {/* Time */}
            <div className="flex flex-col px-4 flex-1">
                <div className="flex items-center gap-2 mb-1">
                <h4 className="text-gray-700 font-medium">Time</h4>
            </div>

            <div className="flex items-center">
                <input
                type="text"
                placeholder="Search your time"
                className="w-full rounded-md py-1 text-[11px] outline-none placeholder:text-gray-400 focus:bg-gray-200 border-none"
                />
            <FaChevronDown className="ml-3"/>
            </div>
            </div>
            </div>
        </div>
</div>
);



    return (
        <div className={classes}>
            <div>
                {swapped ? objectB : objectA}
            </div>

            <button
                onClick={handleSwap}
                style={{color:"var(--PickDropbgColor)"}}
                className="bg-blue-600 hover:bg-blue-400 cursor-pointer absolute justify-center ml-5 rounded-lg flex items-center w-[60px] aspect square p-3  shadow-sm hover:shadow-lg">
                <TfiExchangeVertical className="text-3xl" />
            </button>

            <div>
                {swapped ? objectA : objectB}
            </div>
        </div>
);

}