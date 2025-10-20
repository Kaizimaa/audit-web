"use client";
import { DownloadOutlined, SearchOutlined } from "@ant-design/icons";
import { Table, Input, Button, Space } from "antd";
import { useState } from "react";

interface DataItem {
  key: number;
  no: number;
  fullName: string;
  region: string;
  branchs: string;

}

const KKAPage = () => {
  const [searchText, setSearchText] = useState("");
  const [searchedColumn, setSearchedColumn] = useState("");
  const [dataSource, setDataSource] = useState<DataItem[]>([
    {
      key: 1,
      no: 1,
      fullName: "Muhammad Aziz",
      region: "Area - 01",
      branchs: "Ciamis",
    },
  ]);

  const handleDownload = () => {
  };

  const handleSearch = ({selectedKeys, confirm, dataIndex}:any) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters: any) => {
    clearFilters();
    setSearchText("");
  };

  const getColumnSearchProps = (dataIndex: any) => ({
  filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }:any) => (
    <div style={{ padding: 8 }}>
      <Input
        placeholder={`Pencarian`}
        value={selectedKeys[0]}
        onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
        onPressEnter={() => handleSearch(selectedKeys)}
        style={{ width: 188, marginBottom: 8, display: 'block' }}
      />
      <Space>
        <Button
          type="primary"
          onClick={() => handleSearch(selectedKeys)}
          icon={<SearchOutlined />}
          size="small"
          style={{ width: 90, backgroundColor: "#00008b", color: "white" }}
        >
          Cari
        </Button>
        <Button onClick={() => handleReset(clearFilters)} size="small" style={{ width: 90 }}>
          Reset
        </Button>
      </Space>
    </div>
  ),
  filterIcon: (filtered:any) => <SearchOutlined style={{ color: filtered ? '#1890ff' : undefined }} />,
  onFilter: ({value, record}:any) =>
    record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
});

  const columns = [
    {
      key: "1",
      title: "No",
      dataIndex: "no",
      editable: true,
    },
    {
      key: "2",
      title: "Auditor",
      dataIndex: "fullName",
      ...getColumnSearchProps("fullName"),
      editable: true,
    },
    {
      key: "3",
      title: "Area",
      dataIndex: "region",
      ...getColumnSearchProps("region"),
      editable: true,
    },
    {
      key: "4",
      title: "Cabang",
      dataIndex: "branchs",
      ...getColumnSearchProps("branchs"),
      editable: true,
    },
  {
    key: "5",
    title: "Action",
    dataIndex: "action",
    render: (record: DataItem) => (
      <>
        <DownloadOutlined
          style={{ color: "", cursor: "pointer", marginRight: 8 }}
          onClick={handleDownload}
        />
      </>
    ),
  },
];

  return (
    <div>
      <header>
        <Table dataSource={dataSource} columns={columns} pagination={false} />
      </header>
    </div>
  );
};

export default KKAPage;
