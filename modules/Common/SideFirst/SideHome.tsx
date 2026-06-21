import { Button, Card, Col, Row, Space, Image } from "antd";
import { SideHomeStyle } from "./SideHomeStyle";
import { CloudOutlined, HomeFilled, MailFilled, PayCircleOutlined, QqOutlined, TwitterSquareFilled, UsergroupAddOutlined, WechatFilled } from "@ant-design/icons";

export default function SideHome() {
    return <SideHomeStyle>
        <div className="content">
            <div className="content-left">
                <h1>小路线后台管理框架</h1>
                <div className="content-text">Open-Deer（小鹿线基础权限框架）史上最精简的基础权限框架系统，完全开源、完全免费。公开解决了快速搭建展示型网站（如：企业官网、技术博客、信息门户等）的框架体系，是电子政务、电信综合门户、企业信息门户、知识管理平台、电子商务平台的基础性软件系统。可以帮助政府、企业或组织灵活、准确、高效、智能地管理信息内容，实现信息的采集、加工、审核、发布、存储、检索、统计、分析、反馈等整个信息生命周期的管理。采用时下最流行的 SpringBoot+Vue3.0 框架搭建开发，具有灵活小巧，配置简单，快速开发等特点。主要解决公司搭建网站成本高、投入大、周期长等问题，也可作为初创公司很好的基础技术框架。</div>
                <div className="content-version">
                    <div>当前版本：1.0.1</div>
                    <Button css={{ height: '70%', width: '100px' }} icon={<PayCircleOutlined />} color="pink" variant="filled" >免费开源</Button>
                </div>
                <div className="content-home">
                    <Button icon={<CloudOutlined />} color="primary" variant="filled">访问码云</Button>
                    <Button icon={<HomeFilled />} color="default" variant="outlined" onClick={() => window.location.replace('https://www.immsf.cn/')}>访问码云</Button>
                </div>
            </div>
            <div className="content-right">
                <h1>技术选型</h1>
                <div className="tech">
                    <div className="techContent">
                        <div>后端技术</div>
                        <Button color="primary" variant="filled">Spring Boot 2</Button>
                        <Button color="primary" variant="filled">Spring Security 5.6.3</Button>
                        <Button color="primary" variant="filled">Hutool 5.8.0</Button>
                        <Button color="primary" variant="filled">MyBatis-Plus 3.5.1</Button>
                        <Button color="primary" variant="filled">Logback</Button>
                        <Button color="primary" variant="filled">...</Button>
                    </div>
                    <div className="techContent">
                        <div>前端技术</div>
                        <Button color="primary" variant="filled">Vue3</Button>
                        <Button color="primary" variant="filled">Vue-Router</Button>
                        <Button color="primary" variant="filled">Pinia</Button>
                        <Button color="primary" variant="filled">Element-Plus</Button>
                        <Button color="primary" variant="filled">Axios</Button>
                        <Button color="primary" variant="filled">Crypto.js</Button>
                        <Button color="primary" variant="filled">WangEditor</Button>
                        <Button color="primary" variant="filled">ECharts</Button>
                        <Button color="primary" variant="filled">...</Button>
                    </div>
                </div>
            </div>
        </div>
        <div className="bottomStyle">
            <Row justify="space-around" css={{ height: '100%', marginTop: '20px' }}>
                <Col span={8} className="colStyle">
                    <Card title="联系方式" className="cardStyle">
                        <div className="space-align-block">
                            <Space align="center" className="spaceStyle">
                                <div><TwitterSquareFilled /><div>官网</div></div>
                                <a className="mock-block" href="https://www.immsf.cn/">https://www.immsf.cn/, https://www.immsf.cn/</a>
                            </Space>
                        </div>
                        <div className="space-align-block">
                            <Space align="center" className="spaceStyle">
                                <div><UsergroupAddOutlined /><div>QQ群</div></div>
                                <div>332134229,332134229</div>
                            </Space>
                        </div>
                        <div className="space-align-block">
                            <Space align="center" className="spaceStyle">
                                <div><WechatFilled /><div>微信</div></div>
                                <div>p13125176391,p13125176391</div>
                            </Space>
                        </div>
                        <div className="space-align-block">
                            <Space align="center" className="spaceStyle">
                                <div><QqOutlined /><div>QQ</div></div>
                                <div>3230134219,3230134219</div>
                            </Space>
                        </div>
                        <div className="space-align-block">
                            <Space align="center" className="spaceStyle">
                                <div><MailFilled /><div>邮箱</div></div>
                                <div>3230134219@qq.com,3230134219@qq.com</div>
                            </Space>
                        </div>
                    </Card>
                </Col>
                <Col span={8} className="colStyle">
                    <Card title="更新日志" className="cardStyle">
                        <div className="space-align-block">
                            <Space className="updateStyle">
                                <div>v1.0.1 — 2022-08-03</div>
                                <a href="https://www.immsf.cn/">查看</a>
                            </Space>
                        </div>
                        <div className="space-align-block">
                            <Space className="updateStyle">
                                <div>v1.0.2 — 2022-08-04</div>
                                <a href="https://www.immsf.cn/">查看</a>
                            </Space>
                        </div>
                    </Card>
                </Col>
                <Col span={8} className="colStyle">
                    <Card title="捐赠支持" className="cardStyle" extra={<a href="#">More</a>}>
                        <div className="pay">
                            <Image css={{ objectFit: 'cover' }} width={110} src={'/public/image/wx.jpg'} />
                            <Image css={{ objectFit: 'cover' }} width={110} src={'/public/image/zfb.jpg'} />
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    </SideHomeStyle>
}
