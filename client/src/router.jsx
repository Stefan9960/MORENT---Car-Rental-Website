import {createBrowserRouter} from "react-router";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Details from "./pages/Details";
import Payment from "./pages/Payment";
import Favorites from "./pages/Favorites";
import DashBoard from "./pages/DashBoard";
import Settings from "./DashBoardPages/Settings";

    const router=createBrowserRouter([
    {
    index:true,
    Component:DashBoard
    },
    {
        path:"/category",
        Component:Category
    },
    {
        path:"details/:collection/:id",
        Component:Details
    },
    {
        path:"/payment/:id",
        Component:Payment
    },
    {
        path:"/favorites",
        Component:Favorites
    },
    {
        path:"/carRent",
        Component:Home
    }
    ]);
export default router;