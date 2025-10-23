import { createBrowserRouter } from "react-router-dom";
import Homelayout from "../layouts/Homelayout";
import Home from "../pages/Home";
import Category from "../pages/Category";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Authlayout from "../layouts/Authlayout";

const router=createBrowserRouter(
    [
        {
            path:'/',
            element:<Homelayout></Homelayout>,
            children:
            [
            { path:"",
             element:<Home></Home>
            },
            { path:"/category/:id",
             element:<Category></Category>,
             loader:()=>fetch('/news.json')
            }
            ]
        },
        {
            path:'/auth',
            element:<Authlayout></Authlayout>,
            children:[
                {
                    path:'/auth/login',
                    element:<Login></Login>
                },
                {
                    path:'/auth/register',
                    element:<Register></Register>
                }
            ]
        },
        {
            path:'/news',
            element:<h2>News Layout</h2>
        }
        ,
        {
            path:'/*',
            element:<h2>Error 404</h2>
        }
    ]
)

export default router;