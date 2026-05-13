import { createBrowserRouter } from "react-router-dom";
import Layout from "../NavbarComp/Layout";
import Login from "../NavbarComp/Pages/Auth/Login";
import Register from "../NavbarComp/Pages/Auth/Register";
import Home from "../HomeContainer/Home";
import ProductDetails from "../HomeContainer/ProductDetails";
import Cart from "../NavbarComp/Carts/Cart";



export let Mymap = createBrowserRouter([
    {
        path: "/",
        element: <Layout/>,
        children: [
            {
                path: "/home",
                element: <Home/>
            },
             {
                path: "/productDetails/:id",
                element: <ProductDetails/>
            },
            {
                path:"/cart",
                element:<Cart/>
            },
            {
                path: "/login",
                element: <Login/>
            },
            {
                path: "/register",
                element: <Register/>
            }]
    }
])