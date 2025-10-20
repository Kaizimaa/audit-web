'use client'
import { Card, Statistic, Button } from "antd";
import { ReloadOutlined } from "@ant-design/icons";
import { useState } from "react";

const generateRandomData = () => {
  return Math.floor(Math.random() * 100);
};

export default function Home() {
  const [data1, setData1] = useState(generateRandomData());
  const [data2, setData2] = useState(generateRandomData());
  const [data3, setData3] = useState(generateRandomData());

  const regenerateData = () => {
    setData1(generateRandomData());
    setData2(generateRandomData());
    setData3(generateRandomData());
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <Button icon={<ReloadOutlined />} onClick={regenerateData}>
        Generate New Data
      </Button>
      <div style={{ marginTop: "20px" }}>
        <Card title="Data 1">
          <Statistic title="Value" value={data1} />
          <p>Some description or visualization for Data 1</p>
        </Card>
        <Card title="Data 2" style={{ marginTop: "20px" }}>
          <Statistic title="Value" value={data2} />
          <p>Some description or visualization for Data 2</p>
        </Card>
        <Card title="Data 3" style={{ marginTop: "20px" }}>
          <Statistic title="Value" value={data3} />
          <p>Some description or visualization for Data 3</p>
        </Card>
      </div>
    </div>
  );
}
