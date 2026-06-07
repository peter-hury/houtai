import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";

const Home = lazy(()=>import('@modules/Home/Home'))
const Login = lazy(()=>import('@modules/Login/Login'))
// const App = lazy(()=>import('@src/App'))

//实现页面懒加载
export const routes = createBrowserRouter([
    // { path: '/', element: <App /> },
    { path: '/', element: <Home /> },
    { path: '/login', element: <Login /> }
])
