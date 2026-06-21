
import { useGetMenuTree, useGetRoutes } from '@src/share/hooks/useGetRoutes';
import type { MenuItem, Route, Routes } from '@src/share/type/projectType';
import { create } from 'zustand';

interface ConterState {
    menuData: MenuItem[],
    inRoutes: Routes[],
    loading: boolean,
    isAuth: boolean,
    fetchMenuData: () => void,
    setIsAuth: (isAuth: boolean) => void,
}

//组件内使用
export const useDateStore = create<ConterState>((set, get) => ({
    menuData: [] as MenuItem[],
    inRoutes: [] as Routes[],
    loading: false,
    isAuth: false,
    //请求服务器获取菜单数据
    fetchMenuData: async () => {
        // 如果已经加载过数据，直接返回
        if (get().inRoutes.length > 0) return;
        
        set({ loading: true });
        try {
            // 模拟请求到的后端数据
            const routes: Route[] = [{
                "id": "1001",
                "label": "首页", // 路由名称 (name)
                "path": "homeMenu",    // 路由路径 (path)
                "component": "@modules/Common/SideFirst/SideHome", // 组件路径 (用于动态 import)
                "icon": "UserOutlined",
                "hidden": false, // 是否在菜单中隐藏
                "meta": {
                    "title": "首页", // 页面标题
                    "roles": ["user", "editor"] // 所需角色
                },
            },
            {
                "id": "1002",
                "label": "系统管理", // 路由名称 (name)
                "path": "systemMana",    // 路由路径 (path)
                "component": "", // 组件路径 (用于动态 import)
                "icon": "UserOutlined",
                "hidden": false, // 是否在菜单中隐藏
                "meta": {
                    "title": "系统管理", // 页面标题
                    "roles": ["user", "editor"] // 所需角色
                },
                "children": [ // 子菜单
                    {
                        "id": "10021",
                        "label": "用户管理",
                        "path": "userMana", // 注意：子路由 path 通常是相对路径
                        "component": "@modules/Common/SystemMana/UserMana",
                        "hidden": false,
                        "meta": {
                            "title": "首页", // 页面标题
                            "roles": ["user", "editor"] // 所需角色
                        },
                    },
                    {
                        "id": "10022",
                        "label": "角色管理",
                        "path": "roleMana", // 注意：子路由 path 通常是相对路径
                        "component": "@modules/Common/SystemMana/RoleMana",
                        "hidden": false,
                        "meta": {
                            "title": "首页", // 页面标题
                            "roles": ["user", "editor"] // 所需角色
                        },
                    },
                ]
            },
            {
                "id": "1003",
                "label": "系统监控", // 路由名称 (name)
                "path": "systemMonitor",    // 路由路径 (path)
                "component": "", // 组件路径 (用于动态 import)
                "icon": "UserOutlined",
                "hidden": false, // 是否在菜单中隐藏
                "meta": {
                    "title": "系统监控", // 页面标题
                    "roles": ["user", "editor"] // 所需角色
                },
                "children": [ // 子菜单
                    {
                        "id": "10031",
                        "label": "用户数据",
                        "path": "userDate", // 注意：子路由 path 通常是相对路径
                        "component": "@modules/Common/SystemList/UserDate",
                        "hidden": false,
                        "meta": {
                            "title": "首页", // 页面标题
                            "roles": ["user", "editor"] // 所需角色
                        },
                    },
                    {
                        "id": "10032",
                        "label": "管理员数据",
                        "path": "adminDate", // 注意：子路由 path 通常是相对路径
                        "component": "@modules/Common/SystemList/AdminDate",
                        "hidden": false,
                        "meta": {
                            "title": "首页", // 页面标题
                            "roles": ["user", "editor"] // 所需角色
                        },
                    },
                ]
            },
            {
                "id": "1004",
                "label": "小鹿线", // 路由名称 (name)
                "path": "xiaoLuCloud",    // 路由路径 (path)
                "component": "@modules/Common/XiaoLu/XiaoLuCloud", // 组件路径 (用于动态 import)
                "icon": "UserOutlined",
                "hidden": false, // 是否在菜单中隐藏
                "meta": {
                    "title": "小鹿线", // 页面标题
                    "roles": ["user", "editor"] // 所需角色
                },
            },
            ]
            // 生成路由和菜单
            const generatedRoutes = useGetRoutes(routes);
            const generatedMenu = useGetMenuTree(routes);
            set({ menuData: generatedMenu, inRoutes: generatedRoutes });
        } finally {
            set({ loading: false });
        }
    },
    setIsAuth: (isAuth: boolean) => set({ isAuth }),
}));

//到处store实例在组件外使用
// export const dateStore = useDateStore.getState()


