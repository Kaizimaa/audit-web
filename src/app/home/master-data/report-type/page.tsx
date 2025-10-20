"use client";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Table, Input, Button, Modal } from "antd";
import { useState } from "react";

interface DataItem {
  key: number;
  no: number;
  report: string;
  reportCode: string;
}

const ReportTypePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingData, setEditingData] = useState<DataItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newReportName, setNewReportName] = useState("");
  const [newReportCode, setNewReportCode] = useState("");
  const [dataSource, setDataSource] = useState<DataItem[]>([
    {
      key: 1,
      no: 1,
      report: "Clarification",
      reportCode: "CK",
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
      title: "Nama Laporan",
      dataIndex: "report",
      editable: true,
    },
    {
      key: "3",
      title: "Kode Laporan",
      dataIndex: "reportCode",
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
    if (newReportName.trim() === '' || newReportCode.trim() === '') {
        Modal.error({
          title: 'Error',
          okText: 'OK',
          okType: 'danger',
          content: 'Nama Laporan Dan Kode Laporan Harus Di Isi !',
        });
        return;
      }
    const newData: DataItem = {
      key: Date.now(),
      no: dataSource.length + 1,
      report: newReportName,
      reportCode: newReportCode,
    };
    setDataSource([...dataSource, newData]);
    setIsAdding(false);
    setNewReportName("");
    setNewReportCode("");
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
            setNewReportName("");
            setNewReportCode("");
          }}
          onOk={handleAddData}
        >
          <Input
            placeholder="Nama Laporan"
            value={newReportName}
            onChange={(e) => setNewReportName(e.target.value)}
            style={{ marginBottom: 8 }}
          />
          <Input
            placeholder="Kode Laporan"
            value={newReportCode}
            onChange={(e) => setNewReportCode(e.target.value)}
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
          <Input
          style={{ marginBottom: 8 }}
            value={editingData?.report || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                report: e.target.value,
              }))
            }
          />
          <Input
            value={editingData?.reportCode || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                reportCode: e.target.value,
              }))
            }
          />
        </Modal>
      </header>
    </div>
  );
};

export default ReportTypePage;
