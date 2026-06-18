import { useEffect, useState } from "react";
import { cryptoHooks } from "@src/share/hooks/cryptoJs";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { Card, Empty, Layout, Menu, theme, Button, Image, Breadcrumb } from 'antd';
import './home.css';

const { Header, Sider, Content } = Layout;
const siderStyle: React.CSSProperties = {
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
  // console.log('userMess',userMess);


  // 如果参数不存在，显示加载或空状态
  useEffect(() => {
    if (token) {
      const indeEncrypted = JSON.parse(cryptoHooks.decrypted(token)) as string[]
      setUserMess({ username: indeEncrypted[1], password: indeEncrypted[2] })
    } else {
      setUserMess({ username: '', password: '' })
    }
  }, [token]);

  if (!token) return <Empty description={<div onClick={() => { window.location.replace('/login') }}>请先登录</div>} />

  function logout() {
    localStorage.removeItem('token')
    window.location.replace('/login')
    console.log('退出登录');
  }

  return <div>
    <Layout>
      <div className="sider">
        <Sider
          style={siderStyle}
          trigger={<Button type="primary" danger onClick={() => logout()}>退出登录</Button>}
          collapsible
          collapsed={collapsed}>
          <div css={{ textAlign: 'center' }} onClick={() => logout()} >
            <Image
              css={{ objectFit: 'cover' }}
              height={60}
              preview={false}
              src={'/public/image/jiangnan.jpg'} />
          </div>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={['1']}
            css={{ overflow: 'auto' }}
            items={[
              {
                key: '1',
                icon: <UserOutlined />,
                label: 'nav 1',
              },
              {
                key: '2',
                icon: <VideoCameraOutlined />,
                label: 'nav 2',
              },
              {
                key: '3',
                icon: <UploadOutlined />,
                label: 'nav 3',
              },
              {
                key: '4',
                icon: <UserOutlined />,
                label: 'nav 4',
              },
              {
                key: '5',
                icon: <VideoCameraOutlined />,
                label: 'nav 5',
              },
              {
                key: '6',
                icon: <UploadOutlined />,
                label: 'nav 6',
              }, {
                key: '1',
                icon: <UserOutlined />,
                label: 'nav 1',
              },
              {
                key: '2',
                icon: <VideoCameraOutlined />,
                label: 'nav 2',
              },
              {
                key: '3',
                icon: <UploadOutlined />,
                label: 'nav 3',
              },
              {
                key: '4',
                icon: <UserOutlined />,
                label: 'nav 4',
              },
              {
                key: '5',
                icon: <VideoCameraOutlined />,
                label: 'nav 5',
              },
              {
                key: '6',
                icon: <UploadOutlined />,
                label: 'nav 6',
              }, {
                key: '1',
                icon: <UserOutlined />,
                label: 'nav 1',
              },
              {
                key: '2',
                icon: <VideoCameraOutlined />,
                label: 'nav 2',
              },
              {
                key: '3',
                icon: <UploadOutlined />,
                label: 'nav 3',
              },
              {
                key: '4',
                icon: <UserOutlined />,
                label: 'nav 4',
              },
              {
                key: '5',
                icon: <VideoCameraOutlined />,
                label: 'nav 5',
              },
              {
                key: '6',
                icon: <UploadOutlined />,
                label: 'nav 6',
              }, {
                key: '1',
                icon: <UserOutlined />,
                label: 'nav 1',
              },
              {
                key: '2',
                icon: <VideoCameraOutlined />,
                label: 'nav 2',
              },
              {
                key: '3',
                icon: <UploadOutlined />,
                label: 'nav 3',
              },
              {
                key: '4',
                icon: <UserOutlined />,
                label: 'nav 4',
              },
              {
                key: '5',
                icon: <VideoCameraOutlined />,
                label: 'nav 5',
              },
              {
                key: '6',
                icon: <UploadOutlined />,
                label: 'nav 6',
              },
            ]}
          />
        </Sider>
      </div>
      <Layout>
        <div className="sider">
          <Header style={{ padding: 0, background: colorBgContainer, display: 'flex', height: '70px', gap: '8px'}}>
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
            <div>欢迎来到小路培训中心</div>
            <Card style={{ height: '70px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
              <div>用户名：{userMess.username}</div>
              <div>密码：{userMess.password}</div>
            </Card>
          </Header>
          <Breadcrumb
            items={[{ title: 'Home' }, { title: 'List' }, { title: 'App' }]}
            style={{ margin: '24px 16px' }}
          />
          <Content
            style={{
              margin: '24px 16px',
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            Content
          </Content>
        </div>
      </Layout>
    </Layout>
  </div>

}
