import { LoginContainer } from "./Login.style";
import { Form, Input, Image, Checkbox, Button, message, Card } from "antd";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const [checkValue, setCheckValue] = useState(false);

    async function onFinish() {
        const values = await form.validateFields();
        console.log(values);

        try {
            navigate(`/Home/${values[1]}/${values[2]}`, { replace: true });
            message.success("登录密码发送成功");
            message.success("登录成功！");
        } catch (error) {
            message.error('登录失败')
        }
    }

    return <LoginContainer>
        <Card>
            <div>用户名：Admin123</div>
            <div>密码：123456</div>
        </Card>
        <Form
            form={form}
            className="loginStyle"
            onFinish={onFinish}>
            <h1 className="loginTitlle">小路在线基础框架</h1>
            <Form.Item
                name="1"
                rules={[
                    {
                        required: true,
                        message: '请输入用户名！'
                    },
                    {
                        min: 5,
                        message: '用户名长度不能少于5位！'
                    },
                    {
                        max: 10,
                        message: '用户名长度不能超过10位！'
                    },
                    {
                        pattern: /^(?=.*[a-z])(?=.*[A-Z]).+$/,
                        message: '密码必须包含一个大写一个小写！'
                    }
                ]}>
                <Input
                    placeholder="用户名" />
            </Form.Item>
            <Form.Item
                name="2"
                rules={[
                    {
                        required: true,
                        message: '请输入用户名！'
                    },
                    {
                        min: 5,
                        message: '用户名长度不能少于5位！'
                    },
                    {
                        max: 10,
                        message: '用户名长度不能超过10位！'
                    },
                ]}>
                <Input.Password
                    placeholder="密码" />
            </Form.Item>
            <Form.Item
                name="3"
                rules={[
                    {
                        required: true,
                        message: '请输入验证码！'
                    },
                    {
                        len: 4,
                        message: '验证码长度不能少于4位！'
                    }
                ]}>
                <div className="loginTest">
                    <Input
                        showCount={true}
                        maxLength={4}
                        placeholder="验证码" />
                    <Image
                        style={{ cursor: 'pointer' }}
                        preview={false}
                        width={100}
                        height={40}
                        src="err" />
                </div>
            </Form.Item>
            <Form.Item
                valuePropName="checked"
                name='rememberMe'
                rules={[
                    {
                        validator: (_, value) =>
                            value ? Promise.resolve() : Promise.reject(new Error('Should accept agreement')),
                    },
                ]}>
                <Checkbox value={checkValue} onChange={() => setCheckValue(v => !v)}>记住密码</Checkbox>
            </Form.Item>
            <Form.Item>
                <Button className="loginButton" type="primary" htmlType="submit">登录</Button>
            </Form.Item>
        </Form>
    </LoginContainer>;
}
