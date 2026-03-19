import { HiOutlineDotsHorizontal } from "react-icons/hi";
import PickndDrop from "../PickDropDashboard/PickndDrop";
import PieChartWithCenterLabel from "../Chart/PieChartWithCenterLabel";
import moment from "moment";
import { useCarctx } from "../Context/CarContext";

export default function DashBoardPages()
{
    const { item, transacted } = useCarctx();
    return (
    <>
         {/* MAIN GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mr-7 sm:mr-10 md:mr-7 lg:mr-7 lg:ml-0 p-4 w-full">
                    {/* LEFT COMPONENT */}
                    <div className="ml-12 lg:ml-1">
                        <div className="bg-white w-full rounded-lg p-4">
                            <h2 className="text-xl font-semibold">Details Rental</h2>
                            <div className="flex flex-col gap-4 mt-2">
                                <img
                                    src="/MapLocation.png"
                                    alt="Car Rental Location"
                                    className="w-full h-52 sm:h-64 object-cover rounded-xl"
                                />

                                <div className="flex gap-4 items-start">
                                    <img
                                    src={`http://localhost:1337${item.images?.[0]?.formats?.medium?.url || item.images?.[0]?.url}`}
                                    alt={item.name}
                                    className="PaymentCard-bg w-32 h-20 rounded-lg object-contain"
                                    />

                                    <div className="flex flex-col">
                                        <h3 className="font-bold text-[15px]">{item.name}</h3>
                                        <p className="text-[13px] text-gray-500">{item.steering}</p>
                                    </div>
                                </div>
                                <PickndDrop />
                                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                                    <div>
                                        <h3 className="font-bold text-[16px]">Total Rental Price</h3>
                                        <p className="text-[13px] text-gray-400">Overall price, includes discount</p>
                                    </div>
                                    <span className="font-bold text-[22px]">${item.price}.00</span>
                                </div>
                            </div>
                        </div>
                    </div>   

                    <div className="ml-12 md:ml-0 lg:ml-0">
                        {/* RIGHT COMPONENT */}
                        <div className="w-full flex flex-col">
                            <div className="bg-white w-full rounded-lg p-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-xl font-semibold">Top 5 Car Rental</h3>
                                    <HiOutlineDotsHorizontal size={22} className="cursor-pointer" />
                                </div>
                                <PieChartWithCenterLabel />
                            </div>

                            <div className="bg-white rounded-lg p-6 mt-4 max-h-[845px] overflow-y-auto">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-2xl font-semibold">Recent Transactions</h3>
                                    <p className="text-blue-700 cursor-pointer hover:text-blue-500">View all</p>
                                </div>
                                {transacted.map((car) => (
                                <div key={car.id} className="flex mt-6 gap-5 border-b pb-4 border-gray-200">
                                    <img
                                        src={`http://localhost:1337${car.images?.[0]?.formats?.medium?.url || car.images?.[0]?.url}`}
                                        className="w-25 sm:w-30 md:w-25 lg:w-32 h-16 object-contain rounded-lg"
                                        alt={car.name}
                                    />

                                    <div className="flex justify-between w-full">
                                        <div className="flex flex-col">
                                            <h3 className="text-lg font-semibold">{car.name}</h3>
                                            <p className="text-[14px] text-gray-500">{car.typeCar}</p>
                                        </div>

                                        <div className="flex flex-col items-end">
                                            <span className="text-gray-500">{moment().format("DD MMM")}</span>
                                            <span className="font-semibold text-xl">${car.price}.00</span>
                                        </div>
                                    </div>
                                </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
    </>);
}