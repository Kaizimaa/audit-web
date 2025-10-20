"use client";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Table, Input, Button, Modal, Select } from "antd";
import { useState } from "react";

interface DataItem {
  key: number;
  no: number;
  cases: string;
  caseCategori: string;
}

const CaseCategoryPage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingData, setEditingData] = useState<DataItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newCaseCategoryName, setNewCaseCategoryName] = useState("");
  const [newCasesName, setNewCasesName] = useState("");
  const [dataSource, setDataSource] = useState<DataItem[]>([
    {
      key: 1,
      no: 1,
      cases: "NET",
      caseCategori:
        "Tugas dan tanggung jawab terkait penginputan data demo booking",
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
      title: "Kasus",
      dataIndex: "cases",
      editable: true,
    },
    {
      key: "3",
      title: "Kategori Kasus",
      dataIndex: "caseCategori",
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
  const casesOptions = ["NET", "CRD", "MKT", "HRD", "FIN", "GA", "LOG"];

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
      caseCategori: newCaseCategoryName,
      cases: newCasesName,
    };
    setDataSource([...dataSource, newData]);
    setIsAdding(false);
    setNewCaseCategoryName("");
    setNewCasesName("");
  };

  return (
    <div>
      <header>
        <Button
          type="primary"
          style={{ backgroundColor: "#00008b", color: "white",marginBottom:10 }}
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
            setNewCaseCategoryName("");
            setNewCasesName("");
          }}
          onOk={handleAddData}
        >
          <Select
            style={{ width: "30%", marginBottom: 8 }}
            placeholder="Pilih Kasus"
            showSearch={false}
            allowClear={true}
            onChange={(value) => setNewCasesName(value)}
          >
            {casesOptions.map((cases, index) => (
              <Option key={index} value={cases}>
                {cases}
              </Option>
            ))}
          </Select>
          <Input
            placeholder="Input Kategori Kasus"
            value={newCaseCategoryName}
            onChange={(e) => setNewCaseCategoryName(e.target.value)}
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
            style={{ marginBottom: 8, marginRight: 8, width: "30%" }}
            value={editingData?.cases || ""}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                cases: value,
              }))
            }
          >
            {casesOptions.map((cases, index) => (
              <Option key={index} value={cases}>
                {cases}
              </Option>
            ))}
          </Select>
          <Input
            value={editingData?.caseCategori || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                caseCategori: e.target.value,
              }))
            }
          />
        </Modal>
      </header>
    </div>
  );
};

export default CaseCategoryPage;
