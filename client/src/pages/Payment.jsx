import { useLocation } from "react-router";
import { IoIosStarOutline } from "react-icons/io";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router";
import { useCarctx } from "../Context/CarContext";



export default function Payment() {
    const {addToTransacted}=useCarctx();

    const location = useLocation(); 

    const car =
    location.state?.car ||
    JSON.parse(localStorage.getItem("selectedCar"));
    

    return (
        <>
        <Header
            Picture="absolute -top-10 right-9 sm:relative sm:-top-0 sm:right-2 md:relative md:right-0 md:top-0"
            Burger="text-gray-500 max-w-200 flex-grow-9 hidden md:hidden lg:hidden"
            FilterInput="hidden"
            />

        <div className="flex flex-col-reverse md:flex-row relative gap-10 mt-12 ml-12 mr-12">
            <div className="flex w-full flex-col">
                <div style={{backgroundColor:"var(--PaymentBgColor)"}} 
                    className="h-[340px] sm:h-[230px] lg:h-[340px] rounded-lg p-4 font-semibold text-xl">
                    Billing Info 
                    <div className="flex justify-between text-gray-400 text-[14px]">
                        Please enter your billing info 
                        <p>Step 1 of 4</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mt-9">
                        <div className="flex flex-col">
                            <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Name</label>
                            <input type="text" 
                                className="bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                placeholder="Your name"/>
                        </div>
                        <div className="flex flex-col">
                            <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Phone Number</label>
                            <input type="text" 
                                className="bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                placeholder="Phone number"/>
                        </div>
                        <div className="flex flex-col">
                            <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Address</label>
                            <input type="text" 
                                className="bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                placeholder="Address"/>
                        </div>
                        <div className="flex flex-col">
                            <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Town/City</label>
                            <input type="text" 
                                className="bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                placeholder="Town or city"/>
                        </div>
                    </div>
                </div>
                <div style={{backgroundColor:"var(--PaymentBgColor)"}} 
                    className="font-semibold h-[585px] lg:h-[680px] sm:h-[470px] mt-12 text-xl p-4 rounded-lg">Rental Info
                    <div className="flex justify-between text-gray-400 text-[14px]">
                        Please select your rental date 
                        <p>Step 2 of 4</p>
                    </div>
                    <div>
                        <span className="flex gap-3 mb-8 mt-6">
                            <input type="radio" defaultChecked/>
                            <h2>Pick-Up</h2>
                        </span>
                        <span className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Locations</label>
                                <div className="flex relative">
                                    <input type="city" 
                                    className="w-full bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                    placeholder="Insert your city"/>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Date</label>
                                <div className="flex relative">
                                    <input type="date" 
                                        className="w-full bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                        placeholder="Select your date"/>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Time</label>
                                <div className="flex relative">
                                    <input type="time" 
                                    className="w-full bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                    placeholder="Select your time"/>
                                </div>
                            </div>
                        </span>
                        <span className="flex gap-3 mb-8 mt-6">
                            <input type="radio" defaultChecked/>
                            <h2>Drop-Off</h2>
                        </span>
                        <span className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Locations</label>
                                <div className="flex relative">
                                    <input type="city" 
                                    className="w-full bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                    placeholder="Insert your city"/>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Date</label>
                                <div className="flex relative">
                                    <input type="date" 
                                    className="w-full bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                    placeholder="Select your date"/>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Time</label>
                                <div className="flex relative">
                                    <input type="time" 
                                    className="w-full bg-gray-100 outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                    placeholder="Select your time"/>
                                </div>
                            </div>
                        </span>
                    </div>
                </div>
                <div style={{backgroundColor:"var(--PaymentBgColor)"}} 
                    className="font-semibold h-[625px] sm:h-[515px] md:h-[505px] lg:h-[625px] mt-12 text-xl p-4 rounded-lg">Payment Method
                    <div className="flex justify-between text-gray-400 text-[14px]">
                        Please enter your payment method 
                        <p>Step 3 of 4</p>
                    </div>
                    <div className="mt-10">
                        <div className="bg-gray-100 px-6 pb-6 pt-1 rounded-lg">
                            <div className="flex gap-3 mb-8 mt-6">
                            <input type="radio" defaultChecked className="cursor-pointer"/>
                            <div className="flex w-full justify-between items-center">
                                <h2 className="md:text-[15px] lg:text-xl">Credit Card</h2>
                                <div className="flex gap-5">
                                    <img src="/Visa.png" className="w-10 h-7" alt="Visa" />
                                    <img src="/MasterCard.png" className="w-10 h-7" alt="MasterCard" />
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Card Number</label>
                                <div className="flex relative">
                                    <input type="text" 
                                    className="w-full bg-white outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                    placeholder="Card number"/>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Expiration Date</label>
                                <div className="flex relative">
                                    <input type="date" 
                                    className="w-full bg-white outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                    placeholder="MM/DD/YY"/>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">Card Holder</label>
                                <div className="flex relative">
                                    <input type="text" 
                                    className="w-full bg-white outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                    placeholder="Card Holder"/>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <label className="mb-1 text-[10px] lg:text-xl lg:mb-3">CVC</label>
                                <div className="flex relative">
                                    <input type="text" 
                                    className="w-full bg-white outline-none text-gray-400 text-[10px] lg:text-xl rounded-lg py-2 px-3 lg:py-4 lg:px-6" 
                                    placeholder="CVC"/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-100 relative mt-6 rounded-lg flex py-4 px-6 md:py-2 md:px-3 lg:py-4 lg:px-6">
                        <div className="flex justify-between gap-3">
                            <input type="radio" className="cursor-pointer"/>
                            <div className="flex">
                                <div>PayPal</div>
                                <img src="/Paypal.png" 
                                    className="w-20 h-6 absolute top-[35%] right-[25px] md:top-[26%] md:right-[9%] lg:top-[35%] lg:right-[25px]" 
                                    alt="PayPal" />
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-100 relative mt-6 rounded-lg flex py-4 px-6 md:py-2 md:px-3 lg:py-4 lg:px-6">
                        <div className="flex gap-3">
                            <input type="radio"className="cursor-pointer"/>
                            <div className="flex">
                                <div>Bitcoin</div>
                                <img src="/Bitcoin.png" 
                                    className="w-20 h-6 absolute top-[35%] right-[25px] md:top-[26%] md:right-[9%] lg:top-[35%] lg:right-[25px]" 
                                    alt="Bitcoin" />
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
                <div style={{backgroundColor:"var(--PaymentBgColor)"}} 
                    className="font-semibold h-[460px] md:h-[520px] lg:h-[540px] mt-12 mb-12 text-xl p-4 rounded-lg">Confirmation
                    <div className="flex justify-between text-gray-400 w-90 sm:w-full text-[14px]">
                        We are getting to the end. Just few clicks and your rental is ready! 
                        <p>Step 4 of 4</p>
                    </div>
                    <div className="mt-10">
                    
                    <div className="bg-gray-100 relative mt-6 rounded-lg flex py-4 px-6">
                        <div className="flex justify-between gap-3">
                        <input type="checkbox" className="cursor-pointer"/>
                        <div className="flex">
                        <div className="text-[12px] lg:text-xl">I agree with sending an Marketing and newsletter emails. No spam, promissed!</div>
                        </div>
                        </div>
                    </div>
                    <div className="bg-gray-100 relative mt-6 rounded-lg flex py-4 px-6">
                        <div className="flex gap-3">
                        <input type="checkbox" className="cursor-pointer"/>
                        <div className="flex">
                        <div className="text-[12px] lg:text-xl">I agree with our terms and conditions and privacy policy.</div>
                        </div>
                        </div>
                    </div>
                    <Link to={`/`}><button onClick={()=>addToTransacted(car)} alert={"Your payment was made!"} className="cursor-pointer bg-blue-800 text-white hover:bg-blue-700 px-4 py-2 rounded-lg mt-3 sm:mt-8">Rent now</button></Link>
                    <div className="flex flex-col text-gray-400 mb-9 text-[14px] mt-3 sm:mt-8">
                        <FaShieldAlt className="text-[16px] sm:text-[26px] md:text-[29px] lg:text-[36px]" />
                        <p className="font-semibold text-xl text-black">All your data are safe</p> 
                        <p>We are using the most advanced security to provide you the best experience ever.</p>
                    </div>
                    </div>
                </div>
            </div>
            <div style={{backgroundColor:"var(--PaymentBgColor)"}} className="w-full h-[500px] sm:h-[510px] md:h-[535px] lg:w-[620px] lg:h-[570px] rounded-lg pt-2 pl-4 pr-8">
                <h2 className="font-semibold text-xl">Rental Summary</h2>
                <p className="text-[10px] sm:text-[14px] lg:text-[16px] text-gray-500">Prices may change depending on the length of the rental and the <br /> price of your rental car.</p>
                    <div className="flex items-center mt-8 border-b-2 border-gray-200 pb-8">
                        <div>
                            <img 
                                src={`http://localhost:1337${car.images?.[0]?.formats?.medium?.url || car.images?.[0]?.url}`} 
                                alt={car.name} 
                                className="PaymentCard-bg px-2 w-55 h-25 md:w-55 md:h-20 lg:h-28 py-4 rounded-lg"
                                />
                        </div>
                        <div className="flex flex-col ">
                            <h2 className="text-2xl font-semibold ml-5">{car.name}</h2>
                            <span className="flex gap-3">
                                <IoIosStarOutline  className="text-yellow-500 ml-5"/> 
                                <IoIosStarOutline  className="text-yellow-500"/> 
                                <IoIosStarOutline  className="text-yellow-500"/> 
                                <IoIosStarOutline  className="text-yellow-500"/> 
                                <IoIosStarOutline  className=""/>
                            </span>
                        </div>
                    </div>
                    <div className="flex justify-between items-center mt-6">
                        <p className="text-gray-500">Subtotal</p>
                        <p className="text-black font-semibold">${car.price}.00</p>
                    </div>
                    <div className="flex justify-between items-center mt-6">
                        <p className="text-gray-500">Tax</p>
                        <p className="text-black font-semibold">$0</p>
                    </div>
                    <div className="relative mt-6">
                        <input type="text" 
                        placeholder="Apply promo code" 
                        className="w-full outline-none text-gray-500 text-[10px] lg:text-xl bg-gray-100 pl-7 pr-13 py-2 lg:py-4 rounded-lg"/>
                        <p className="absolute top-[11%] lg:top-[16%] lg:p-2 rounded-lg cursor-pointer duration-500 ease-in-out hover:duration-500 ease-in-out right-7 bg-gray-100 hover:bg-white text-black font-semibold">
                            Apply now
                        </p>
                    </div>
                    <div className="mt-8">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="font-semibold text-xl">Total Rental Price</h2>
                                <p className="text-gray-500 text-[10px]">Overall price and includes rental discount</p>
                            </div>
                            <div className="text-black font-semibold text-xl">${car.price}.00</div>
                        </div>
                    </div>
            </div>
        </div>   
    <Footer/> 
    </>
    );
}
