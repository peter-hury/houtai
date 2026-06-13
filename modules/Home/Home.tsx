import { Card, Empty } from "antd";
import { useParams } from "react-router-dom";

export default function Home() {
  const { username, password } = useParams()
  
  console.log('登录参数', username, password);
  
  // 如果参数不存在，显示加载或空状态
  if (!username || !password) {
    return <div css={{ fontSize: '24px', textAlign: 'center' }}>
      <Empty description="请先登录" />
    </div>;
  }
  
  return <div css={{ fontSize: '24px', textAlign: 'center' }}>
    <div>欢迎来到小路培训中心</div>
    <Card>
      <div>用户名：{username}</div>
      <div>密码：{password}</div>
    </Card>
    {/* <Button type="primary" onClick={login}>登录</Button> */}
  </div>;
}
