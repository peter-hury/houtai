import { useEffect, useState } from "react";
import { cryptoHooks } from "@src/share/hooks/cryptoJs";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';
import { Card, Empty, Layout, Menu, theme, Button, Image, Breadcrumb } from 'antd';
import { HomeStyle } from "./HomeStyle";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useDateStore } from "@src/store/store";
import type { MenuItem } from "@src/share/type/projectType";

const { Header, Sider, Content } = Layout;
const siderStyle: React.CSSProperties = {
  height: '100%',
  position: 'sticky',
  insetInlineStart: 0,
  top: 0,
  scrollbarWidth: 'thin',
  scrollbarGutter: 'stable',
};

export default function Home() {
  const token = localStorage.getItem('token');
  const [userMess, setUserMess] = useState({ username: '', password: '' })
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  
  const menuData = useDateStore(state => state.menuData);
  const items: MenuItem[] = menuData as MenuItem[];
  
  // 从 URL 解析当前路径（如 /home/systemMana/userMana -> systemMana/userMana）
  const location = useLocation();
  const currentPath = location.pathname.replace('/home/', '');
  
  // 管理菜单展开状态
  const [menuOpenKeys, setMenuOpenKeys] = useState<string[]>(() => getOpenKeys(currentPath, items));
  
  // 当 URL 变化时，自动更新展开的菜单项
  useEffect(() => {
    setMenuOpenKeys(getOpenKeys(currentPath, items));
  }, [currentPath, items]);
  
  // 根据当前路径构建面包屑
  const breadcrumbItems = buildBreadcrumb(currentPath, items);
  
  const navigate = useNavigate();

  // 获取用户信息
  useEffect(() => {
    if (token) {
      const indeEncrypted = JSON.parse(cryptoHooks.decrypted(token)) as string[]
      setUserMess({ username: indeEncrypted[1], password: indeEncrypted[2] })
    } else {
      setUserMess({ username: '', password: '' })
    }
  }, [token]);

  if (!token) return <Empty description={<div onClick={() => { window.location.replace('/login') }}>请先登录</div>} />

  // 菜单点击
  function menueClick({ key }: { key: string }) {
    // key 是完整路径（如 systemMana/userMana），直接导航
    navigate(`/home/${key}`, { replace: true });
  }

  // 退出登录
  function logout() {
    localStorage.removeItem('token')
    window.location.replace('/login')
  }

  return <HomeStyle>
    <Layout>
      <div className="sider">
        <Sider
          style={siderStyle}
          trigger={<Button type="primary" danger onClick={() => logout()}>退出登录</Button>}
          collapsible
          collapsed={collapsed}>
          <div className="logo" onClick={() => window.location.replace('/login')} >
            <Image
              css={{ objectFit: 'cover' }}
              height={25}
              preview={false}
              src={'/public/image/jiangnan.jpg'} />
            <div
              css={{
                color: 'white',
                fontSize: '16px',
                display: `${collapsed ? 'none' : 'block'}`
              }}>小路基础框架</div>
          </div>
          <Menu 
            theme="dark" 
            mode="inline" 
            items={items} 
            selectedKeys={[currentPath]}
            openKeys={menuOpenKeys}
            onOpenChange={(keys) => setMenuOpenKeys(keys)}
            onSelect={menueClick} 
          />
        </Sider>
      </div>
      <Layout>
        <div className="sider">
          <Header style={{ padding: 0, background: colorBgContainer, display: 'flex', height: '70px', gap: '8px' }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 64,
                height: 64,
              }}
            />
            <div>首页</div>
            <Card style={{ height: '70px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
              <div>用户名：{userMess.username}</div>
              <div>密码：{userMess.password}</div>
            </Card>
          </Header>
          <Breadcrumb
            items={breadcrumbItems}
            style={{ margin: '24px 16px', height: '30px' }}
          />
          <Content
            style={{
              height: 'calc(100vh - 148px)',
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {(() => { console.log('Outlet渲染，当前路径:', currentPath); return null; })()}
            <Outlet />
          </Content>
        </div>
      </Layout>
    </Layout>
  </HomeStyle>
}

// 根据当前路径构建面包屑
function buildBreadcrumb(path: string, menuItems: MenuItem[]): Array<{ title: string }> {
  if (!path) return [{ title: '首页' }];
  
  const pathParts = path.split('/');
  const result: Array<{ title: string }> = [];
  
  let currentItems = [...menuItems];
  for (const part of pathParts) {
    const item = currentItems.find(i => i.key === part || i.key?.endsWith(`/${part}`));
    if (item) {
      result.push({ title: item.label });
      if (item.children) {
        currentItems = item.children;
      }
    }
  }
  
  return result.length > 0 ? result : [{ title: '首页' }];
}

// 获取应该展开的菜单项
function getOpenKeys(currentPath: string, menuItems: MenuItem[]): string[] {
  if (!currentPath) return [];
  
  const parts = currentPath.split('/');
  
  // 如果只有一级路径（如 homeMenu），说明是一级菜单，不需要展开
  if (parts.length === 1) return [];
  
  const openKeys: string[] = [];
  
  // 逐级构建父级路径（不包括最后一级，因为那是当前选中的项）
  for (let i = 0; i < parts.length - 1; i++) {
    openKeys.push(parts.slice(0, i + 1).join('/'));
  }
  
  return openKeys;
}
