interface Route {
    id: string;
    label: string;
    path: string;
    component: string;
    icon?: string;
    hidden: boolean;
    meta: Meta;
    children?: Route[];
}

interface Meta {
    title: string;
    roles: string[];
}

interface Routes {
    path: string;
    element: React.ReactNode;
    children?: Routes[];
}

type MenuItem = { key: string; icon?: React.ReactNode | any; label: string; children?: MenuItem[]; }


export type { Route, Meta, Routes, MenuItem };
