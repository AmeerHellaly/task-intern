import { createBrowserRouter } from "react-router-dom";
import Navbar from "../layout/Navbar/Navbar";
import Content from "../layout/content/Content";

export const router=createBrowserRouter([
    {
        path:"/",element:<Navbar active={"Dashboard"} />,
        children:[
            {
                path:"/",
                element:<Content active={"Current"}/>
            }
        ]
    }
])