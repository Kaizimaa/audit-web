'use client'
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Table, Input, Button, Modal, Select } from "antd";
import { useState } from "react";

interface DataItem {
  key: number;
  no: number;
  mainOffice: string;
  regions: string;
}

const RegionsPage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingData, setEditingData] = useState<DataItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newRegionsName, setNewRegionsName] = useState("");
  const [newOfficeName, setNewOfficeName] = useState("");
  const [dataSource, setDataSource] = useState<DataItem[]>([
    {
      key: 1,
      no: 1,
      mainOffice: "CMS Maju Sejahtera",
      regions: "Area 1",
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
      title: "Nama Kantor Utama",
      dataIndex: "mainOffice",
      editable: true,
    },
    {
      key: "3",
      title: "Nama Area",
      dataIndex: "regions",
      editable: true,
    },
    {
      key: "4",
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
      regions: newRegionsName,
      mainOffice: newOfficeName,
    };
    setDataSource([...dataSource, newData]);
    setIsAdding(false);
    setNewRegionsName("");
    setNewOfficeName("");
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
          }}
          onOk={handleAddData}
        >
          <Select
            style={{ width: "50%", marginBottom: 8 }}
            placeholder="Pilih Kantor Utama"
            showSearch={false}
            onChange={(value) => setNewOfficeName(value)}
          >
            {mainOfficeOptions.map((office, index) => (
              <Option key={index} value={office}>
                {office}
              </Option>
            ))}
          </Select>
          <Input
            placeholder="Masukkan Area"
            value={newRegionsName}
            onChange={(e) => setNewRegionsName(e.target.value)}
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
            style={{ marginBottom: 8, marginRight:5, width: "50%" }}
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
          <Input
          style={{ marginBottom: 8, marginRight:5 }}
            value={editingData?.regions || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                regions: e.target.value,
              }))
            }
          />
        </Modal>
      </header>
    </div>
  );
};

export default RegionsPage;
