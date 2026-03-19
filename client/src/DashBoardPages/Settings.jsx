import {useState,useRef,useEffect} from "react";
import { FaSun } from "react-icons/fa";
import { BsMoonStarsFill } from "react-icons/bs";
import { IoIosNotifications } from "react-icons/io";
import { IoIosNotificationsOff } from "react-icons/io";
import { useCarctx } from "../Context/CarContext";
export default function Settings(){
    const toggle1 = useRef(null);   ////Parent Reference for Dark Mode toggle
    const toggle2 = useRef(null);   ////Child Reference for Dark Mode toggle Btn
    const toggle3=useRef(null);     ////Parent Reference Notifications for Notifications toggle
    const toggle4=useRef(null);     ////Child Reference Notifications for Notifications toggle
    const {toggleIcon,toggleParent2}=useCarctx();
    const [displayNotifications,setDisplayNotifications]=useState(true);

        useEffect(()=>{
        if (toggle1.current && toggle2.current && toggle3.current && toggle4.current) {
            toggle1.current.style.transition="transform 1.25s";
            toggle1.current.style.transform= toggleIcon ? "translate(1px)":"translate(20px)";
            toggle1.current.style.backgroundColor= toggleIcon ? "#2563EB":"#D1D5DB";
            toggle2.current.style.backgroundColor= toggleIcon  ? "#D1D5DB":"#2563EB";
            toggle2.current.style.transition="background 0.25s";
            toggle3.current.style.transition="transform 1.25s";
            toggle3.current.style.transform= displayNotifications ? "translate(1px)":"translate(24px)";
            toggle3.current.style.backgroundColor= displayNotifications ? "#2563EB":"#D1D5DB";
            toggle4.current.style.backgroundColor= displayNotifications ? "#D1D5DB":"#2563EB";
            toggle4.current.style.transition="background 0.25s";
            
    }
        },[toggleIcon,displayNotifications]);
    
    const toggleParent1=()=>{
        setDisplayNotifications(prev=>!prev);
    };
    
    return(
    <>
        <div className="pt-7  pl-10 w-full border-l border-gray-200 shadow-md bg-white pr-11">
            <h1 className="text-4xl pb-8">Settings</h1>
            <div className="border-2 rounded-lg flex justify-between py-5 px-6 border-gray-200">
                <div className="text-[19px] text-black font-semibold">
                    Language
                </div>
                <div>
                    <select className="border-2 w-[200px] lg:w-[555px] border-gray-200 rounded-lg py-2 px-1 outline-none" name="English" id="">
                        <option value="">English</option>
                        <option value="">Русский</option>
                        <option value="">Romînă</option>
                        <option value="">Français</option>
                        <option value="">Português</option>
                    </select>
                </div>
            </div>
            <div className="flex justify-between gap-7 mt-4">
            <div className="border-2 rounded-lg w-full flex justify-between items-center py-4 px-6 border-gray-200">
                <div className="text-[12px] sm:text-[19px] w-full text-black font-semibold">
                    Dark Mode
                </div>
                <div ref={toggle2} onClick={toggleParent2} className="bg-gray-300 cursor-pointer w-13 rounded-full p-1">
                    <div
                        ref={toggle1}
                        className="bg-white w-5 h-5 flex justify-center items-center rounded-full transition-transform duration-1200">
                            {toggleIcon ? <FaSun className="text-yellow-400"/>:<BsMoonStarsFill className="text-blue-900"/>}
                    </div>
                </div>
            </div>
            <div className="border-2 rounded-lg w-full flex justify-between items-center py-4 px-6 border-gray-200">
                <div className="text-[12px] sm:text-[19px] text-black font-semibold">
                    Notifications
                </div>
                <div ref={toggle4} onClick={toggleParent1} className="bg-gray-300 cursor-pointer w-13 rounded-full p-1">
                    <div ref={toggle3} 
                    className="bg-white w-5 h-5 flex justify-center items-center  rounded-full transition-transform duration-1200">
                        {displayNotifications ? <IoIosNotificationsOff className="text-orange-400"/>:<IoIosNotifications className="text-orange-700"/>}</div>
                </div>
            </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-4">
            <div className="border-2 rounded-lg w-full h-auto flex justify-between py-4 px-6 border-gray-200">
                <div className="text-[22px] text-black font-semibold">
                    Account
                    <div className="flex text-[17px] justify-between gap-12 mt-6">
                        <span className="flex flex-col gap-8 justify-start items-center">
                            <h3 className="">Name</h3>
                            <h3 className="">Email</h3>
                            <h3 className="">Phone</h3>
                        </span>
                        <div className="w-full">
                        <span className="flex flex-col gap-3 relative w-full justify-center items-end">
                            <input type="text" className="border w-full text-gray-800 outline-none py-2 px-4 border-gray-200 rounded-lg"/>
                            <input type="email" className="border w-full text-gray-800 outline-none py-2 px-4 border-gray-200 rounded-lg"/>
                            <input type="phone" className="border w-full text-gray-800 outline-none py-2 px-4 border-gray-200 rounded-lg"/>
                        </span>
                        </div>
                        <div>
                        <button className="relative top-28 cursor-pointer px-4 py-2 rounded-lg bg-blue-800 hover:bg-blue-600 text-white">Save</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-2 relative w-full h-[230px] mb-10 lg:h-auto rounded-lg flex justify-between py-4 px-6 border-gray-200">
                <div className="text-[23px] text-black font-semibold">
                    Privacy
                    <div className="flex gap-1 justify-center text-gray-800 mt-9 items-center">
                        <span className="text-[18px]">
                            Password
                        </span>
                        <span className="flex flex-col pl-5 gap-4 w-full justify-center items-center">
                            <input type="password" className="border w-full outline-none py-1.5 px-4 border-gray-200 rounded-lg"/>
                        </span>
                    </div>
                    <p className="absolute right-7 pt-4 text-gray-500 text-[18px] cursor-pointer">
                        Change
                    </p>
                </div>
            </div>
            </div>
        </div>
    </>);
}