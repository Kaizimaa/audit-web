"use client";

import { Form, Input, Button } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import "@/styles/globals.css";
import Typography from "antd/lib/typography";
import { useState } from "react";
import { useAuth } from "@/app/auth";



const { Text, Title } = Typography;

export default function LoginPage() {
  const [errors, setErrors] = useState([]);
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");


  const {login , isLoading, user } = useAuth({middleware: 'guest'});


  const handlerLogin = async (e:any) => {
    e.preventDefault();
    
    login({ username, password, setErrors})
  };

  return (
    <div className="login">
      <div className="outline-none">
      <img src="/example.jpg" alt="logo" width={650} height={800} />
      </div>
      <div className="login-page">
        <div className="flex justify-center mb-10">
          <img src="/logonew.png" alt="logo cms" width={200} height={175} />
        </div>
        <Typography
          style={{
            textAlign: "center",
            marginTop: "20px",
            marginBottom: "30px",
          }}
        >
          <Title level={4}>Hai, Selamat Datang Di Audit CMS</Title>
          <Text>Masukkan Data Kamu Untuk Masuk !</Text>
        </Typography>

        <div className="w-full max-w-md">
          {errors && <p className="text-red-500">{errors}</p>}
          <Form
            name="login"
            initialValues={{ remember: true }}
            onFinish={handlerLogin}
          >
            <Form.Item
              name="username"
              rules={[{ required: true, message: "Masukkan nama pengguna!" }]}
            >
              <Input
                prefix={<UserOutlined className="site-form-item-icon" />}
                placeholder="Nama Pengguna"
                id="username"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </Form.Item>
            <Form.Item
              name="password"
              rules={[{ required: true, message: "Masukkan kata sandi!" }]}
            >
              <Input.Password
                prefix={<LockOutlined className="site-form-item-icon" />}
                type="password"
                placeholder="Kata Sandi"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Item>
            <Form.Item>
              <Button
                type="primary"
                block
                style={{ backgroundColor: "#00008b", color: "white" }}
                htmlType="submit"
                loading={isLoading}
                className="w-full"
              >
                Masuk
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
}
