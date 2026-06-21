import { createRoot } from 'react-dom/client'
import { Routes } from "@src/router/Route";

//公用css
import "antd"

createRoot(document.getElementById('root')!).render(
    <Routes />
)
