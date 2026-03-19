import { FaInfoCircle } from "react-icons/fa";
import { IoShieldCheckmarkSharp } from "react-icons/io5";
import { FaQuestion } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";

export default function HelpCenter(){
    return(
    <>
                <div className="pt-7 pl-10 w-full border-l border-gray-200 shadow-md bg-white pr-11">
                    <h1 className="text-4xl ml-5 lg:ml-0 pb-8">Help & Center</h1> 
                    <div className="grid ml-5 lg:ml-0 grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="border border-gray-200 rounded-lg p-6">
                            <h1 className="text-xl flex justify-start items-center gap-3 font-semibold"><FaInfoCircle size={31} className="text-blue-600"/>About</h1>
                            <p className="text-gray-500 mt-6">MO-RENT is a modern car-rental platform designed to make the process fast, safe, and accessible.
                                Our goal is to offer users a simple, transparent, and reliable experience.
                                We focus on constant improvement and expanding our services to meet every customer's needs.</p>
                        </div>
                        <div className="border border-gray-200 rounded-lg p-6">
                            <h1 className="text-xl flex justify-start items-center gap-3 font-semibold"><IoShieldCheckmarkSharp size={31} className="text-blue-600"/>License</h1>
                            <p className="text-gray-500 mt-6">MO-RENT operates in accordance with regulations related to car-rental services and data usage. 
                                All design, functionality, and content rights are protected.
                                Any unauthorized use of the platform's elements is strictly prohibited.</p>
                        </div>
                        <div className="border border-gray-200 rounded-lg p-6">
                            <h1 className="text-xl flex justify-start items-center gap-3 font-semibold"><FaQuestion size={31} className="text-red-600"/>FAQs</h1>
                            <p className="text-gray-500 mt-6">Here you can find answers to the most common questions about bookings, cancellations, and payment methods. 
                                This information helps you understand how the platform works and how to use our services. 
                                If you don't find the answer you need, feel free to contact us anytime.</p>
                        </div>
                        <div className="border border-gray-200 rounded-lg p-6">
                            <h1 className="text-xl flex justify-start items-center gap-3 mb-5 font-semibold"><FaEnvelope size={31} className="text-orange-600"/>Contact Us</h1>
                            <p className="text-gray-500 mt-6">For support, suggestions, or reporting an issue, you can reach us at support@morent.com. 
                                Our team responds quickly and is ready to assist you. We are available Monday to Friday, from 09:00 to 18:00.</p>
                        </div>
                    </div>
                </div>
    </>
    );
}