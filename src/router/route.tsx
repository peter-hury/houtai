import Error from "@modules/Error/Error";
import { useDateStore } from "@src/store/store";
import { lazy, useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

//页面懒加载
const Home = lazy(() => import('@modules/Home/Home'))
const Login = lazy(() => import('@modules/Login/Login'))

export function Routes() {
    const { loading, inRoutes } = useDateStore();
    const [router, setRouter] = useState<any>(null);

    // 在 Routes 挂载时加载菜单数据
    useEffect(() => {
        useDateStore.getState().fetchMenuData();
    }, []);

    useEffect(() => {
        // 数据加载中或无数据时，不创建路由器
        if (loading || inRoutes.length === 0) {
            setRouter(null);
            return;
        }

        // 数据加载完成后，创建完整的路由配置
        const routesConfig = [
            { path: '/', element: <Login /> },
            { path: '*', element: <Error /> },
            { path: '/login', element: <Login /> },
            {
                path: '/home',
                element: <Home />,
                children: inRoutes
            }
        ];

        setRouter(createBrowserRouter(routesConfig));
    }, [inRoutes, loading]);

    // 数据加载中显示 loading
    if (!router) {
        return <div style={{ textAlign: 'center', padding: '50px' }}>加载中...</div>;
    }

    return <RouterProvider router={router} />
}
