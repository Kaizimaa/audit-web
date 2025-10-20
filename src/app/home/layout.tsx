'use client'
import "@/styles/globals.css";
import SideBar from "@/components/sidebar";
import { Layout } from "antd";
import type { ReactNode } from 'react';


const { Content } = Layout;

interface MyAppProps {
  children: ReactNode;
}

export default function MyApp({ children }: MyAppProps) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <SideBar />
      <Layout className="site-layout">
        <Content style={{ margin: "0" }}>
          <div style={{ padding: 24, minHeight: 360, fontSize: 10 }}>
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
