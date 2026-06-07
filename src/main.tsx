import { createRoot } from 'react-dom/client'
import { routes } from "@src/router/route.tsx";
import { RouterProvider } from 'react-router-dom';

//公用css
import "antd"

createRoot(document.getElementById('root')!).render(
    <RouterProvider router={routes}>
    </RouterProvider>
)
