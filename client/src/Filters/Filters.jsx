import { useCarctx } from "../Context/CarContext";

export default function Filters({FilterWidth})
{
    const {typeCounts,
        capacityCounts,
        selectedType,
        selectedCapacity,
        handleCheckBoxChange,
        handleCapacityChange,
        track,setTrack}=useCarctx();
    return(
    <>
        <div style={{backgroundColor:"var(--FilterbgColor)"}} className={FilterWidth}>
                {/*Filters*/}
            <div className="mt-7 ml-9 flex flex-col overflow-y-auto gap-5">
                <div>
                    <h2 className="text-gray-500 font-semibold">
                        TYPE
                    </h2>
                </div>
                <span className="flex flex-row-reverse items-center justify-end">
                    <label className="ml-2">Sport ({typeCounts.Sport})</label>
                    <input type="checkbox" value="Sport"
                    checked={selectedType.includes("Sport")} 
                    onChange={()=>handleCheckBoxChange("Sport")} 
                    className="cursor-pointer"/>
                </span>
                <span className="flex flex-row-reverse items-center justify-end">
                    <label className="ml-2">SUV ({typeCounts.SUV})</label>
                    <input type="checkbox" value="SUV"
                    checked={selectedType.includes("SUV")} onChange={()=>handleCheckBoxChange("SUV")} className="cursor-pointer"/>
                </span>
                <span className="flex flex-row-reverse items-center justify-end">
                    <label className="ml-2">Sedan ({typeCounts.Sedan})</label>
                    <input type="checkbox" value="Sedan"
                    checked={selectedType.includes("Sedan")} onChange={()=>handleCheckBoxChange("Sedan")} className="cursor-pointer"/>
                </span>
                <span className="flex flex-row-reverse items-center justify-end">
                    <label className="ml-2">Hatchback ({typeCounts.Hatchback})</label>
                    <input type="checkbox" value="Hatchback"
                    checked={selectedType.includes("Hatchback")} onChange={()=>handleCheckBoxChange("Hatchback")} className="cursor-pointer"/>
                </span>
                <span className="flex flex-row-reverse items-center justify-end">
                    <label className="ml-2">Coupe ({typeCounts.Coupe})</label>
                    <input type="checkbox" value="Coupe"
                    checked={selectedType.includes("Coupe")} onChange={()=>handleCheckBoxChange("Coupe")} className="cursor-pointer"/>
                </span>
            </div>                   
            <div className="mt-7 ml-9 flex flex-col gap-5">
                <div>
                    <h2 className="text-gray-500 font-semibold">CAPACITY</h2>
                </div>
                <span className="flex flex-row-reverse items-center justify-end">
                    <h2 className="ml-2">2 People ({capacityCounts["2"]})</h2>
                    <input type="checkbox" value="2"
                    checked={selectedCapacity.includes(2)} onChange={()=>handleCapacityChange(2)} className="cursor-pointer"/>
                </span>
                <span className="flex flex-row-reverse items-center justify-end">
                    <h2 className="ml-2">4 People ({capacityCounts["4"]})</h2>
                    <input type="checkbox" value="4"
                    checked={selectedCapacity.includes(4)} onChange={()=>handleCapacityChange(4)}  className="cursor-pointer"/>
                </span>
                <span className="flex flex-row-reverse items-center justify-end">
                    <h2 className="ml-2">5 People ({capacityCounts["5"]})</h2>
                    <input type="checkbox" value="5"
                    checked={selectedCapacity.includes(5)} onChange={()=>handleCapacityChange(5)}  className="cursor-pointer"/>
                </span>
                <span className="flex flex-row-reverse items-center justify-end">
                    <h2 className="ml-2">6 People ({capacityCounts["6"]})</h2>
                    <input type="checkbox" value="6"
                    checked={selectedCapacity.includes(6)} onChange={()=>handleCapacityChange(6)}  className="cursor-pointer"/>
                </span>
            </div>
            <div className="mt-7 ml-9 flex flex-col gap-5">
                <h2 className="text-gray-500 font-semibold">PRICE</h2>
                <input type="range" value={track} min="0" max="100" 
                    onChange={(e)=>setTrack(e.target.value)}  id="volume" 
                    className="mr-6 cursor-pointer"/>
                <label htmlFor="volume">Max Price ${track}</label>
            </div>
        </div>
    </>);
}