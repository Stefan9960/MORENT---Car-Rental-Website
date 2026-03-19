import Header from "../components/Header";
import { MdCarRental } from "react-icons/md";
import { RiHome5Fill } from "react-icons/ri";
import { BsBarChartLine } from "react-icons/bs";
import { TfiWallet } from "react-icons/tfi";
import { LuMessageCircleMore, LuCalendarDays } from "react-icons/lu";
import { TbSettings2 } from "react-icons/tb";
import { RiErrorWarningLine } from "react-icons/ri";
import { BiBriefcase } from "react-icons/bi";
import { TbLogout2 } from "react-icons/tb";
import { FaSun } from "react-icons/fa";
import { BsMoonStarsFill } from "react-icons/bs";
import DashBoardPage from "../DashBoardPages/DashBoardPage";
import Settings from "../DashBoardPages/Settings";
import HelpCenter from "../DashBoardPages/HelpCenter";
import Reimburse from "../DashBoardPages/Reimburse";
import Insight from "../DashBoardPages/Insight";
import CalendarPage from "../DashBoardPages/CalendarPage";
import Inbox from "../DashBoardPages/Inbox";
import { Link } from "react-router";
import { useState, useRef, useEffect } from "react";
import { useCarctx } from "../Context/CarContext";

export default function DashBoard() {
    const [page, setPage] = useState("DashBoardPage");
    const { toggleIcon, toggleParent2 } = useCarctx();

    const toggle3 = useRef(null);
    const toggle4 = useRef(null);

    // 🔥 STEP 1: Actually activate Tailwind dark mode by adding/removing <html class="dark">
    useEffect(() => {
        if (!toggleIcon) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [toggleIcon]);

    // 🔥 STEP 2: Animate your toggle (your original code)
    useEffect(() => {
        if (toggle3.current && toggle4.current) {
            toggle3.current.style.transition = "transform 1.25s";
            toggle3.current.style.transform = toggleIcon ? "translate(1px)" : "translate(22px)";
            toggle3.current.style.backgroundColor = toggleIcon ? "#2563EB" : "#D1D5DB";
            toggle4.current.style.backgroundColor = toggleIcon ? "#D1D5DB" : "#2563EB";
            toggle4.current.style.transition = "background 0.25s";
        }
    }, [toggleIcon]);

    return (
        <>
            <Header
                Picture="absolute -top-34 right-9 sm:relative sm:-top-12 sm:right-2 md:relative md:right-0 md:top-0"
                Burger="text-gray-500 md:hidden lg:hidden"
                FilterInput="flex flex-row relative mt-4 md:ml-12 md:mt-0"
            />

            <div className="flex w-full min-h-screen bg-white dark:bg-black transition-colors duration-300">
                {/* SIDEBAR */}
                <div className="hidden lg:flex flex-col bg-white dark:bg-black w-69 min-h-screen p-4 shadow-sm transition-colors duration-300">
                    <h2 className="text-gray-300 font-bold ml-2">MAIN MENU</h2>

                    <ul className="flex flex-col gap-1 mt-3">
                        <li
                            onClick={() => setPage("DashBoardPage")}
                            className="cursor-pointer text-gray-400 flex gap-3 hover:bg-blue-400 hover:text-white rounded-lg p-2 items-center"
                        >
                            <RiHome5Fill size={28} /> Dashboard
                        </li>

                        <Link to="/carRent">
                            <li className="cursor-pointer text-gray-400 flex gap-3 hover:bg-blue-400 hover:text-white rounded-lg p-2 items-center">
                                <MdCarRental size={28} /> Car Rent
                            </li>
                        </Link>

                        <li
                            onClick={() => setPage("Insight")}
                            className="cursor-pointer text-gray-400 flex gap-4 hover:bg-blue-400 hover:text-white rounded-lg p-2 items-center"
                        >
                            <BsBarChartLine size={22} /> Insight
                        </li>

                        <li
                            onClick={() => setPage("Reimburse")}
                            className="cursor-pointer text-gray-400 flex gap-4 hover:bg-blue-400 hover:text-white rounded-lg p-2 items-center"
                        >
                            <TfiWallet size={22} /> Reimburse
                        </li>

                        <li
                            onClick={() => setPage("Inbox")}
                            className="cursor-pointer text-gray-400 flex gap-4 hover:bg-blue-400 hover:text-white rounded-lg p-2 items-center"
                        >
                            <LuMessageCircleMore size={26} /> Inbox
                        </li>

                        <li
                            onClick={() => setPage("CalendarPage")}
                            className="cursor-pointer text-gray-400 flex gap-4 hover:bg-blue-400 hover:text-white rounded-lg p-2 items-center"
                        >
                            <LuCalendarDays size={28} /> Calendar
                        </li>
                    </ul>

                    <h2 className="text-gray-300 font-bold ml-2 mt-8">PREFERENCES</h2>

                    <ul className="flex flex-col gap-2 mt-4">
                        <li
                            onClick={() => setPage("Settings")}
                            className="cursor-pointer text-gray-400 flex gap-4 hover:bg-blue-400 hover:text-white rounded-lg p-2 items-center"
                        >
                            <TbSettings2 size={27} /> Settings
                        </li>

                        <li
                            onClick={() => setPage("HelpCenter")}
                            className="cursor-pointer text-gray-400 flex gap-4 hover:bg-blue-400 hover:text-white rounded-lg p-2 items-center"
                        >
                            <RiErrorWarningLine size={27} /> Help & Center
                        </li>

                        {/* Dark Mode */}
                        <li className="cursor-pointer text-gray-400 flex gap-4 hover:bg-blue-400 hover:text-white rounded-lg p-2 items-center">
                            <BiBriefcase size={27} /> Dark Mode
                            <div
                                ref={toggle4}
                                onClick={toggleParent2}
                                className="bg-gray-300 cursor-pointer w-13 rounded-full p-1"
                            >
                                <div
                                    ref={toggle3}
                                    className="bg-white dark:bg-black w-5 h-5 flex justify-center items-center text-yellow-400 rounded-full"
                                >
                                    {toggleIcon ? (
                                        <FaSun className="text-yellow-400" />
                                    ) : (
                                        <BsMoonStarsFill className="text-blue-900" />
                                    )}
                                </div>
                            </div>
                        </li>
                    </ul>

                    <div className="cursor-pointer text-gray-400 flex gap-4 hover:bg-blue-400 hover:text-white rounded-lg p-2 mt-auto items-center">
                        <TbLogout2 size={27} /> Log Out
                    </div>
                </div>

                {/* Render pages */}
                {page === "DashBoardPage" && <DashBoardPage />}
                {page === "Settings" && <Settings />}
                {page === "HelpCenter" && <HelpCenter />}
                {page === "Reimburse" && <Reimburse />}
                {page === "Insight" && <Insight />}
                {page === "CalendarPage" && <CalendarPage />}
                {page === "Inbox" && <Inbox />}
            </div>
        </>
    );
}
