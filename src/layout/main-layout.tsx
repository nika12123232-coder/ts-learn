import {
  ContactsOutlined,
  HomeOutlined,
  ProductOutlined,
} from "@ant-design/icons";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Layout, Menu, theme, type MenuProps } from "antd";
import { type PropsWithChildren } from "react";

const { Header, Content, Sider } = Layout;

const items: MenuProps["items"] = [
  {
    key: "/",
    icon: <HomeOutlined />,
    label: "Главная",
  },
  {
    key: "/products",
    icon: <ProductOutlined />,
    label: "Товары",
  },
  {
    key: "/contacts",
    icon: <ContactsOutlined />,
    label: "Контакты",
  },
  {
    key: "/product",
    icon: <ProductOutlined />,
    label: "Продукт",
  },
];

export const MainLayout = ({ children }: PropsWithChildren) => {
  const navigate = useNavigate();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <Layout>
      <Sider collapsible>
        <Menu
          theme="dark"
          mode="inline"
          onSelect={(item) =>
            navigate({
              to: item.key,
            })
          }
          selectedKeys={[currentPath]}
          items={items}
        />
      </Sider>
      <Layout style={{ minHeight: "100vh" }}>
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <Content style={{ margin: "24px 16px 0" }}>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};
