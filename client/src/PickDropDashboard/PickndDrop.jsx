import { FaChevronDown } from "react-icons/fa6";

export default function PickndDrop() {
    const sections = ["Pick up", "Drop off"];

    return (
        <div className="flex flex-col gap-6">
            {sections.map((section, idx) => (
                <div key={idx} className="bg-white rounded-lg p-4">
                   {/* Section Title */}
                    <div className="flex items-center gap-2 mb-4">
                        <input type="radio" defaultChecked className="accent-blue-600" />
                        <h3 className="font-semibold text-sm sm:text-base">{section}</h3>
                    </div>

                     {/* Inputs */}
                    <div className="flex flex-col sm:flex-row md:flex-col lg:flex-col lg:w-full gap-4">
                     {/* Location */}
                        <div className="flex-1 flex flex-col lg:flex-col">
                            <label className="text-gray-700 font-medium text-xs sm:text-sm mb-1">
                                Location
                            </label>
                            <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                                <input
                                type="text"
                                placeholder="Chișinău"
                                className="w-full py-2 px-2 text-xs sm:text-sm outline-none placeholder:text-gray-400 focus:bg-gray-100"
                                />
                                <FaChevronDown className="text-gray-500 mx-2" />
                            </div>
                        </div>

                       {/* Date */}
                        <div className="flex-1 flex flex-col">
                            <label className="text-gray-700 font-medium text-xs sm:text-sm mb-1">
                                Date
                            </label>
                            <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                                <input
                                type="date"
                                className="w-full py-2 px-2 text-xs sm:text-sm outline-none focus:bg-gray-100"
                                />
                                <FaChevronDown className="text-gray-500 mx-2" />
                            </div>
                        </div>

                        {/* Time */}
                        <div className="flex-1 flex flex-col">
                            <label className="text-gray-700 font-medium text-xs sm:text-sm mb-1">
                                Time
                            </label>
                        <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                            <input
                                type="time"
                                className="w-full py-2 px-2 text-xs sm:text-sm outline-none focus:bg-gray-100"
                            />
                            <FaChevronDown className="text-gray-500 mx-2" />
                        </div>
                    </div>
        </div>
        </div>
        ))}
    </div>
    );
}
