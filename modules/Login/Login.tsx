import { LoginContainer } from "./Login.style";
import { Form, Input, Checkbox, Button, message, Card } from "antd";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { cryptoHooks } from "@src/share/hooks/cryptoJs";
import Captcha from "@src/share/hooks/Captcha";
import { useDateStore } from "@src/store/store";

export default function Login() {
    const navigate = useNavigate();
    const [form] = Form.useForm();
    const [checkValue, setCheckValue] = useState(false);
    const token = localStorage.getItem('token');
    const [code, setCode] = useState('');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const {fetchMenuData, setIsAuth} = useDateStore.getState();

    useEffect(() => {
        if (token) {
            navigate('/home', { replace: true })
        } else {
            navigate('/login', { replace: true });
        }
        // token ? navigate('/home', { replace: true }) : navigate('/login', { replace: true });
    }, [token]);

    useEffect(() => {
        if (isAuthenticated) {
            fetchMenuData()
        }
    }, [isAuthenticated])

    async function onFinish() {
        const values = await form.validateFields();
        console.log(values);
        const inEncrypted = cryptoHooks.encrypted(JSON.stringify(values));
        // console.log('inEncrypted', inEncrypted);
        // const indeEncrypted = cryptoHooks.decrypted(inEncrypted);
        // console.log('indeEncrypted', indeEncrypted);
        localStorage.setItem('token', inEncrypted);
        try {
            message.success("登录密码发送成功");
            message.success("登录成功！");
            navigate('/home', { replace: true });
            setIsAuthenticated(true)
            setIsAuth(true)
        } catch (error) {
            message.error('登录失败')
        }
    }

    // 获取生成的验证码
    function getCaptcha(code: string) {
        console.log(code);
    };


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
                validateFirst={true}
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
                validateFirst={true}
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
                validateFirst={true}
                rules={[
                    {
                        validator: (_, value) =>
                            value ? Promise.resolve() : Promise.reject(new Error('请输入验证码')),
                    },
                    {
                        len: 4,
                        message: '验证码长度不能少于4位！'
                    },
                    {
                        validator: (_, value) =>
                            value === code ? Promise.resolve() : Promise.reject(new Error('验证码错误')),
                    },
                ]}>
                <div className="loginTest">
                    <Input
                        showCount={true}
                        maxLength={4}
                        placeholder="验证码" />
                    <Captcha onCaptchaChange={(code) => getCaptcha(code)} setCode={setCode} />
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
                <div className="loginButton">
                    <Button type="primary" htmlType="submit">登录</Button>
                    <Button type="primary" danger >注册</Button>
                </div>
            </Form.Item>
        </Form>
    </LoginContainer>;
}
