import { LoginContainer } from "./Login.style";
import { Form, Input, Image, Checkbox, Button } from "antd";

export default function Login() {
    return <LoginContainer>
        <Form className="loginStyle">
            <h1 className="loginTitlle">小路在线基础框架</h1>
            <Form.Item>
                <Input placeholder="用户名" />
            </Form.Item>
            <Form.Item>
                <Input.Password placeholder="密码" />
            </Form.Item>
            <Form.Item>
                <div className="loginTest">
                    <Input placeholder="验证码" />
                    <Image 
                    style={{cursor:'pointer'}}
                    preview={false}
                    width={100} 
                    height={40} 
                    src="err" />
                </div>
            </Form.Item>
            <Form.Item>
                <Checkbox>记住密码</Checkbox>
            </Form.Item>
            <Form.Item>
                <Button className="loginButton" type="primary">登录</Button>
            </Form.Item>
        </Form>
    </LoginContainer>;
}
