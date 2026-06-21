import { lazy } from "react";
import { LazyWrap } from "./LazyWrap";
import { Outlet } from "react-router-dom";
import type { MenuItem, Route, Routes } from "../type/projectType";
import * as iconMap from '@ant-design/icons';

const module = import.meta.glob('@modules/**/*.{ts,tsx}')

// 将后端获取的树形menu结构转换为react-router-dom的路由结构
export function useGetRoutes(values: Route[]): Routes[] {
    return values.map((value: Route) => {
        const { path, component, children } = value;
        
        if (children && children.length > 0) {
            // 父级路由使用 Outlet 占位符
            return {
                path: path,
                element: <Outlet />,
                children: useGetRoutes(children),
            }
        } else {
            // 叶子节点：动态导入组件
            const physicalPath = component.replace('@modules', 'modules');
            const moduleKey = Object.keys(module).find(key => key.includes(physicalPath));
            
            if (!moduleKey) {
                console.error(`组件未在 glob 中找到: ${component}`);
                return { 
                    path: path, 
                    element: <div style={{padding: '20px'}}>组件未找到: {component}</div> 
                };
            }
            
            const Component = lazy(() => module[moduleKey]().then((mod: any) => ({ default: mod.default })));
            return {
                path: path,
                element: LazyWrap(Component),
            }
        }
    });
}

// 将后端获取的树形菜单结构转换为menu结构
// parentPath 用于构建完整的菜单 key（如 systemMana/userMana）
export function useGetMenuTree(values: Route[], parentPath: string = ''): MenuItem[] {
    return values.map((value: Route) => {
        const { label, path, icon, children } = value;
        const fullPath = parentPath ? `${parentPath}/${path}` : path;
        let menuIconNode: React.ReactNode = null;
        if (icon && iconMap[icon as keyof typeof iconMap]) {
            const IconComponent = iconMap[icon as keyof typeof iconMap] as any;
            menuIconNode = <IconComponent />;
        }
        
        if (children && children.length > 0) {
            return {
                key: fullPath,
                label: label,
                icon: menuIconNode,
                children: useGetMenuTree(children, fullPath),
            }
        } else {
            return {
                key: fullPath,
                label: label,
                icon: menuIconNode,
            }
        }
    });
}
