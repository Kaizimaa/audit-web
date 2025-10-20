"use client";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Table, Input, Button, Modal, Select } from "antd";
import { useState } from "react";

interface DataItem {
  key: number;
  no: number;
  mainOffice: string;
  region: string;
  area: string;
}

const AreasPage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingData, setEditingData] = useState<DataItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newAreaName, setNewAreaName] = useState("");
  const [newRegionsName, setNewRegionsName] = useState("");
  const [newOfficeName, setNewOfficeName] = useState("");
  const [dataSource, setDataSource] = useState<DataItem[]>([
    {
      key: 1,
      no: 1,
      mainOffice: "CMS Maju Sejahtera",
      region: "Area - 01",
      area: "Kuningan",
    },
  ]);

  const columns = [
    {
      key: "1",
      title: "No",
      dataIndex: "no",
      editable: true,
    },
    {
      key: "2",
      title: "Kantor Utama",
      dataIndex: "mainOffice",
      editable: true,
    },
    {
      key: "3",
      title: "Area",
      dataIndex: "region",
      editable: true,
    },
    {
      key: "4",
      title: "KCU",
      dataIndex: "area",
      editable: true,
    },
    {
      key: "5",
      title: "Action",
      dataIndex: "action",
      render: (text: string, record: DataItem) => (
        <>
          <EditOutlined
            style={{ color: "", cursor: "pointer", marginRight: 8 }}
            onClick={() => Edit(record)}
          />
          <DeleteOutlined
            style={{ color: "red", cursor: "pointer", marginLeft: 8 }}
            onClick={() => Delete(record.key)}
          />
        </>
      ),
    },
  ];

  const { Option } = Select;
  const mainOfficeOptions = ["CMS Maju Sejahtera"];
  const regionsOptions = ["Area - 00" , "Area - 01" , "Area - 02" , "Area - 03" , "Area - 04" , "Area - 05" , "Area - 06" , "Area - 07" , "Area - 08" , "Area - 09"];


  const Delete = (key: number) => {
    Modal.confirm({
      title: "Apakah Yakin Data Ini Akan Dihapus ?",
      okText: "Ya",
      cancelText: "Tidak",
      okType: "danger",
      onOk: () => {
        setDataSource((prevDataSource) =>
          prevDataSource.filter((item) => item.key !== key)
        );
      },
    });
  };

  const AddData = () => {
    setIsAdding(true);
  };

  const Edit = (record: DataItem) => {
    setIsEditing(true);
    setEditingData({ ...record });
  };

  const resetEdit = () => {
    setIsEditing(false);
    setEditingData(null);
  };

  const handleAddData = () => {
    const newData: DataItem = {
      key: Date.now(),
      no: dataSource.length + 1,
      region: newRegionsName,
      mainOffice: newOfficeName,
      area: newAreaName,
    };
    setDataSource([...dataSource, newData]);
    setIsAdding(false);
    setNewRegionsName("");
    setNewOfficeName("");
    setNewAreaName("");
  };

  return (
    <div>
      <header>
        <Button
          type="primary"
          style={{ backgroundColor: "#00008b", color: "white", marginBottom: 10 }}
          onClick={AddData}
          icon={<PlusOutlined />}
        >
          Tambah Data
        </Button>
        <Table dataSource={dataSource} columns={columns} pagination={false} />
        <Modal
          title="Tambah Data"
          open={isAdding}
          okText="Simpan"
          okButtonProps={{
            style: { backgroundColor: "#00008b", color: "white" },
          }}
          cancelText="Batal"
          onCancel={() => {
            setIsAdding(false);
            setNewRegionsName("");
            setNewOfficeName("");
            setNewAreaName("");
          }}
          onOk={handleAddData}
        >
          <Select
            style={{ width: "50%", marginBottom: 8, marginRight: 8 }}
            placeholder="Pilih Kantor Utama"
            showSearch={false}
            allowClear={true}
            onChange={(value) => setNewOfficeName(value)}
          >
            {mainOfficeOptions.map((mainOffice, index) => (
              <Option key={index} value={mainOffice}>
                {mainOffice}
              </Option>
            ))}
          </Select>
          <Select
            style={{ width: "30%", marginBottom: 8, marginRight: 8 }}
            placeholder="Pilih Area"
            showSearch={false}
            allowClear={true}
            onChange={(value) => setNewRegionsName(value)}
          >
            {regionsOptions.map((regions, index) => (
              <Option key={index} value={regions}>
                {regions}
              </Option>
            ))}
          </Select>
          <Input
            placeholder="Input KCU"
            value={newAreaName}
            onChange={(e) => setNewAreaName(e.target.value)}
          />
        </Modal>
        <Modal
          title="Edit Data"
          open={isEditing}
          okText="Simpan"
          okButtonProps={{
            style: { backgroundColor: "#00008b", color: "white" },
          }}
          cancelText="Batal"
          onCancel={() => resetEdit()}
          onOk={() => {
            setDataSource((prevDataSource) =>
              prevDataSource.map((data) => {
                if (data.key === editingData!.key) {
                  return { ...data, ...editingData! };
                } else {
                  return data;
                }
              })
            );
            resetEdit();
          }}
        >
          <Select
            style={{ marginBottom: 8, marginRight: 8, width: "50%" }}
            value={editingData?.mainOffice || ""}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                mainOffice: value,
              }))
            }
          >
            {mainOfficeOptions.map((mainOffice, index) => (
              <Option key={index} value={mainOffice}>
                {mainOffice}
              </Option>
            ))}
          </Select>
          <Select
            style={{ marginBottom: 8, marginRight:8, width: "30%" }}
            value={editingData?.region || ""}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                regions: value,
              }))
            }
          >
            {regionsOptions.map((regions, index) => (
              <Option key={index} value={regions}>
                {regions}
              </Option>
            ))}
          </Select>
          <Input
            value={editingData?.area || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                area: e.target.value,
              }))
            }
          />
        </Modal>
      </header>
    </div>
  );
};

export default AreasPage;
