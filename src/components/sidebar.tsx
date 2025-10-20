'use client'
import { Layout, Typography, Menu } from "antd";
import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  AlertOutlined,
  AppstoreAddOutlined,
  AuditOutlined,
  BarcodeOutlined,
  CalendarOutlined,
  DashboardOutlined,
  FileAddOutlined,
  FileExclamationOutlined,
  FileOutlined,
  FileProtectOutlined,
  FileSearchOutlined,
  HomeOutlined,
  NotificationOutlined,
  PieChartOutlined,
  ScheduleOutlined,
  TeamOutlined,
  UserAddOutlined,
  UserSwitchOutlined,
  WarningOutlined,
} from "@ant-design/icons";

const { Sider } = Layout;
const { Title } = Typography;

const renderMenuItems = (items:any) =>
  items.map((item:any) =>
    item.items ? (
      <Menu.SubMenu key={item.key} icon={item.icon} title={item.title}>
        {renderMenuItems(item.items)}
      </Menu.SubMenu>
    ) : (
      <Menu.Item key={item.key} icon={item.icon}>
        {item.title}
      </Menu.Item>
    )
  );

export default function SideBar() {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const handleMenuClick = (key :any) => {
    router.push(key);
  };

  const onCollapse = (collapsed :any) => {
    setCollapsed(collapsed);
  };

  const menuItems = [
    {
      key: "/home",
      icon: <DashboardOutlined />,
      title: "Dashboard",
    },
    {
      key: "/home/schedule",
      icon: <CalendarOutlined />,
      title: "Jadwal Inspeksi",
      items: [
        {
          key: "/home/schedule/reguler-asignment",
          icon: <ScheduleOutlined />,
          title: "Penjadwalan Rutin",
        },
        {
          key: "/home/schedule/spesial-asignment",
          icon: <NotificationOutlined />,
          title: "Penjadwalan Khusus",
        },
      ],
    },
    {
      key: "/home/lha",
      icon: <AuditOutlined />,
      title: "LHA",
    },
    {
      key: "/home/kka",
      icon: <FileOutlined />,
      title: "KKA",
    },
    {
      key: "/home/clarification",
      icon: <FileExclamationOutlined />,
      title: "Klarifikasi",
    },
    {
      key: "/home/bap",
      icon: <FileSearchOutlined />,
      title: "BAP",
    },
    {
      key: "/home/followup",
      icon: <WarningOutlined />,
      title: "Tindak Lanjut",
    },
    {
      key: "/home/report",
      icon: <FileProtectOutlined />,
      title: "Laporan",
    },
    {
      key: "/home/master-data",
      icon: <FileAddOutlined />,
      title: "Master Data",
      items: [
        {
          key: "/home/master-data/users",
          icon: <UserAddOutlined />,
          title: "User Management",
        },
        {
          key: "/home/master-data/main-office",
          icon: <HomeOutlined />,
          title: "Kantor Utama",
        },
        {
          key: "/home/master-data/regions",
          icon: <HomeOutlined />,
          title: "Area",
        },
        {
          key: "/home/master-data/areas",
          icon: <HomeOutlined />,
          title: "KCU",
        },
        {
          key: "/home/master-data/branchs",
          icon: <HomeOutlined />,
          title: "KCP",
        },
        {
          key: "/home/master-data/report-type",
          icon: <BarcodeOutlined />,
          title: "Kode Laporan",
        },
        {
          key: "/home/master-data/levels",
          icon: <TeamOutlined />,
          title: "Tingkatan",
        },
        {
          key: "/home/master-data/cases",
          icon: <AppstoreAddOutlined />,
          title: "Divisi",
        },
        {
          key: "/home/master-data/case-categories",
          icon: <PieChartOutlined />,
          title: "Kategori SOP",
        },
        {
          key: "/home/master-data/penaltys",
          icon: <AlertOutlined />,
          title: "Sanksi",
        },
        {
          key: "/home/master-data/roles",
          icon: <UserSwitchOutlined />,
          title: "Role Management",
        },
      ],
    },
  ];

  return (
    <Sider
      theme="dark"
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
    >
      <div>
        <Typography
          style={{
            textAlign: "center",
            marginTop: "10px",
            marginBottom: "10px",
          }}
        >
          <Title level={1} style={{ color: "white" }}>AUDIT</Title>
        </Typography>
        <Menu
          theme="dark"
          mode={collapsed ? "vertical" : "inline"}
          onClick={({ key }) => handleMenuClick(key)}
        >
          {renderMenuItems(menuItems)}
        </Menu>
      </div>
    </Sider>
  );
}
