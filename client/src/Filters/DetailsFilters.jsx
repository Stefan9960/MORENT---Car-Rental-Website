import { useCarctx } from "../Context/CarContext";

export default function DetailsFilters({FilterWidth})
{
    const {
        typeCountsDetails,
        capacityCountsDetails,
        handleCheckBoxTypeDetails,
        handleCheckBoxCapDetails,
        trackDetails,setTrackDetails,
        selectedDetailsType,
        selectedDetailsCapacity}=useCarctx();
    return(
    <>
            <div style={{backgroundColor:"var(--FilterbgColor)"}} className={FilterWidth}>
                    {/*Filters*/}
                <div className="mt-7 ml-9 flex flex-col overflow-y-auto gap-5">
                    <div>
                        <h2 className="text-gray-500 font-semibold">TYPE</h2>
                    </div>
                    <span className="flex flex-row-reverse items-center justify-end">
                        <label className="ml-2">Sport (0)</label>
                        <input type="checkbox" value="Sport"
                        checked={selectedDetailsType.includes("Sport")} 
                        onChange={()=>handleCheckBoxTypeDetails("Sport")} 
                        className="cursor-pointer"/>
                    </span>
                    <span className="flex flex-row-reverse items-center justify-end">
                        <label className="ml-2">SUV ({typeCountsDetails.SUV})</label>
                        <input type="checkbox" value="SUV"
                        checked={selectedDetailsType.includes("SUV")} 
                        onChange={()=>handleCheckBoxTypeDetails("SUV")} 
                        className="cursor-pointer"/>
                    </span>
                    <span className="flex flex-row-reverse items-center justify-end">
                        <label className="ml-2">Sedan (0)</label>
                        <input type="checkbox" value="Sedan"
                        checked={selectedDetailsType.includes("Sedan")} 
                        onChange={()=>handleCheckBoxTypeDetails("Sedan")} 
                        className="cursor-pointer"/>
                    </span>
                    <span className="flex flex-row-reverse items-center justify-end">
                        <label className="ml-2">Hatchback ({typeCountsDetails.Hatchback})</label>
                        <input type="checkbox" value="Hatchback"
                        checked={selectedDetailsType.includes("Hatchback")} 
                        onChange={()=>handleCheckBoxTypeDetails("Hatchback")} 
                        className="cursor-pointer"/>
                    </span>
                    <span className="flex flex-row-reverse items-center justify-end">
                        <label className="ml-2">Coupe (0)</label>
                        <input type="checkbox" value="Coupe"
                        checked={selectedDetailsType.includes("Coupe")} 
                        onChange={()=>handleCheckBoxTypeDetails("Coupe")} 
                        className="cursor-pointer"/>
                    </span>
                </div>                   
                <div className="mt-7 ml-9 flex flex-col gap-5">
                    <div>
                        <h2 className="text-gray-500 font-semibold">
                            CAPACITY
                        </h2>
                    </div>
                    <span className="flex flex-row-reverse items-center justify-end">
                        <h2 className="ml-2">2 People (0)</h2>
                        <input type="checkbox" value="2"
                            checked={selectedDetailsCapacity.includes(2)} 
                            onChange={()=>handleCheckBoxCapDetails(2)} 
                            className="cursor-pointer"/>
                    </span>
                    <span className="flex flex-row-reverse items-center justify-end">
                        <h2 className="ml-2">4 People ({capacityCountsDetails.Hatchback})</h2>
                        <input type="checkbox" value="4"
                            checked={selectedDetailsCapacity.includes(4)} 
                            onChange={()=>handleCheckBoxCapDetails(4)}  
                            className="cursor-pointer"/>
                    </span>
                    <span className="flex flex-row-reverse items-center justify-end">
                            <h2 className="ml-2">5 People (0)</h2>
                            <input type="checkbox" value="5"
                            checked={selectedDetailsCapacity.includes(5)} 
                            onChange={()=>handleCheckBoxCapDetails(5)}  
                            className="cursor-pointer"/>
                    </span>
                    <span className="flex flex-row-reverse items-center justify-end">
                            <h2 className="ml-2">6 People ({capacityCountsDetails.SUV})</h2>
                            <input type="checkbox" value="6"
                            checked={selectedDetailsCapacity.includes(6)} 
                            onChange={()=>handleCheckBoxCapDetails(6)}  
                            className="cursor-pointer"/>
                    </span>
                </div>
                <div className="mt-7 ml-9 flex flex-col gap-5">
                    <h2 className="text-gray-500 font-semibold">PRICE</h2>
                    <input type="range" value={trackDetails} min="0" max="100" 
                        onChange={(e)=>setTrackDetails(e.target.value)}  id="volume" 
                        className="mr-6 cursor-pointer"/>
                    <label htmlFor="volume">Max Price ${trackDetails}</label>
                </div>
            </div>
    </>);
}