"use client";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Table, Input, Button, Modal, Select } from "antd";
import { useState } from "react";

interface DataItem {
  key: number;
  no: number;
  nip: string;
  fullName: string;
  username: string;
  email: string;
  password: string;
  branchs: string;
  mainOffice: string;
  region: string;
  area: string;
  roles: string;
  levels: string;
}

const UsersPage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingData, setEditingData] = useState<DataItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newNIPKode, setNewNIPKode] = useState("");
  const [newFullName, setNewFullName] = useState("");
  const [newUserName, setNewUserName] = useState("");
  const [newEmailName, setNewEmailName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newBranchName, setNewBranchName] = useState("");
  const [newRolesName, setNewRolesName] = useState("");
  const [newLevels, setNewLevels] = useState("");
  const [newAreaName, setNewAreaName] = useState("");
  const [newRegionsName, setNewRegionsName] = useState("");
  const [newOfficeName, setNewOfficeName] = useState("");
  const [dataSource, setDataSource] = useState<DataItem[]>([
    {
      key: 1,
      no: 1,
      nip: "12346766543",
      fullName: "Muhammad Fauzan Firdaus",
      username: "Fauzan",
      email: "fauzan@fauzan",
      password: "123456",
      mainOffice: "CMS Maju Sejahtera",
      region: "Area - 01",
      area: "Kuningan",
      branchs: "Ciamis",
      roles: "Admin",
      levels: "Pusat",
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
      dataIndex: "nip",
      editable: true,
    },
    {
      key: "3",
      title: "Nama Lengkap",
      dataIndex: "fullName",
      editable: true,
    },
    {
      key: "4",
      title: "Username",
      dataIndex: "username",
      editable: true,
    },
    {
      key: "5",
      title: "Email",
      dataIndex: "email",
      editable: true,
    },
    {
      key: "6",
      title: "Password",
      dataIndex: "password",
      editable: true,
    },

    {
      key: "7",
      title: "Kantor Utama",
      dataIndex: "mainOffice",
      editable: true,
    },
    {
      key: "8",
      title: "Area",
      dataIndex: "region",
      editable: true,
    },
    {
      key: "9",
      title: "KCU",
      dataIndex: "area",
      editable: true,
    },
    {
      key: "10",
      title: "KCP",
      dataIndex: "branchs",
      editable: true,
    },
    {
      key: "11",
      title: "Peran",
      dataIndex: "roles",
      editable: true,
    },
    {
      key: "12",
      title: "Tingkat",
      dataIndex: "levels",
      editable: true,
    },
    {
      key: "13",
      title: "Action",
      dataIndex: "action",
      render: (text: string, record: DataItem) => (
        <>
          <EditOutlined
            style={{ color: "", cursor: "pointer", marginRight: 8 }}
            onClick={() => Edit(record)}
          />
          <DeleteOutlined
            style={{ color: "red", cursor: "pointer" }}
            onClick={() => Delete(record.key)}
          />
        </>
      ),
    },
  ];

  const { Option } = Select;
  const mainOfficeOptions = ["CMS Maju Sejahtera"];
  const regionsOptions = [
    "Area - 00",
    "Area - 01",
    "Area - 02",
    "Area - 03",
    "Area - 04",
    "Area - 05",
    "Area - 06",
    "Area - 07",
    "Area - 08",
    "Area - 09",
  ];
  const areasOptions = [
    "Temanggung",
    "Kendari",
    "Pare - Pare",
    "Cileunyi",
    "Kudus",
    "Magelang",
    "Marisa",
    "Karawang",
    "Tanggerang",
    "Mojokerto",
  ];
  const branchsOptions = [
    "Temanggung",
    "Kendari",
    "Pare - Pare",
    "Cileunyi",
    "Kudus",
    "Magelang",
    "Marisa",
    "Karawang",
    "Tanggerang",
    "Mojokerto",
  ];
  const roleOptions = ["Admininstrator", "Pengguna"];
  const levelOptions = ["Pusat", "Area", "Wilayah"];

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
      nip: newNIPKode,
      fullName: newFullName,
      branchs: newBranchName,
      username: newUserName,
      email: newEmailName,
      password: newPassword,
      roles: newRolesName,
      levels: newLevels,
    };
    setDataSource([...dataSource, newData]);
    setIsAdding(false);
    setNewRegionsName("");
    setNewOfficeName("");
    setNewNIPKode("");
    setNewAreaName("");
    setNewFullName("");
    setNewBranchName("");
    setNewUserName("");
    setNewEmailName("");
    setNewPassword("");
    setNewRolesName("");
    setNewLevels("");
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
            setNewNIPKode("");
            setNewAreaName("");
            setNewFullName("");
            setNewBranchName("");
            setNewUserName("");
            setNewEmailName("");
            setNewPassword("");
          }}
          onOk={handleAddData}
        >
          <Input
            placeholder="Input NIP"
            style={{ marginBottom: 8 }}
            value={newNIPKode}
            onChange={(e) => setNewNIPKode(e.target.value)}
          />
          <Input
            placeholder="Input Nama Lengkap"
            style={{ marginBottom: 8 }}
            value={newFullName}
            onChange={(e) => setNewFullName(e.target.value)}
          />
          <Input
            placeholder="Input Username"
            style={{ marginBottom: 8 }}
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
          ></Input>
          <Input
            placeholder="Input Email"
            style={{ marginBottom: 8 }}
            value={newEmailName}
            onChange={(e) => setNewEmailName(e.target.value)}
          />
          <Input
            placeholder="Input Password"
            style={{ marginBottom: 8 }}
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <Select
            style={{ width: "50%", marginBottom: 8,marginRight: 8 }}
            placeholder="Pilih Kantor Utama"
            showSearch={false}
            onClear={() => setNewOfficeName("")}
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
            style={{ width: "25%", marginBottom: 8, marginRight: 8 }}
            placeholder="Pilih Area"
            showSearch={false}
            allowClear={true}
            onClear={() => setNewRegionsName("")}
            onChange={(value) => setNewRegionsName(value)}
          >
            {regionsOptions.map((regions, index) => (
              <Option key={index} value={regions}>
                {regions}
              </Option>
            ))}
          </Select>
          <Select
            style={{ width: "25%", marginBottom: 8, marginRight: 8 }}
            placeholder="Pilih KCU"
            showSearch={false}
            allowClear={true}
            onChange={(value) => setNewAreaName(value)}
          >
            {areasOptions.map((areas, index) => (
              <Option key={index} value={areas}>
                {areas}
              </Option>
            ))}
          </Select>
          <Select
            style={{ width: "25%", marginBottom: 8, marginRight: 8 }}
            placeholder="Pilih KCP"
            showSearch={false}
            allowClear={true}
            onChange={(value) => setNewBranchName(value)}
          >
            {branchsOptions.map((branchs, index) => (
              <Option key={index} value={branchs}>
                {branchs}
              </Option>
            ))}
          </Select>
          <Select
            style={{ width: "35%", marginBottom: 8, marginRight: 8 }}
            placeholder="Pilih Peran"
            showSearch={false}
            allowClear={true}
            onChange={(value) => setNewRolesName(value)}
          >
            {roleOptions.map((role, index) => (
              <Option key={index} value={role}>
                {role}
              </Option>
            ))}
          </Select>
          <Select
            style={{ width: "25%", marginBottom: 8, marginRight: 8 }}
            placeholder="Pilih Tingkat"
            showSearch={false}
            allowClear={true}
            onChange={(value) => setNewLevels(value)}
          >
            {levelOptions.map((level, index) => (
              <Option key={index} value={level}>
                {level}
              </Option>
            ))}
          </Select>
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
            value={editingData?.nip || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                nip: e.target.value,
              }))
            }
          />
          <Input
            style={{ marginBottom: 8 }}
            value={editingData?.fullName || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                fullName: e.target.value,
              }))
            }
          />
          <Input
            style={{ marginBottom: 8 }}
            value={editingData?.username || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                username: e.target.value,
              }))
            }
          />
          <Input
            style={{ marginBottom: 8 }}
            value={editingData?.email || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                email: e.target.value,
              }))
            }
          />
          <Input
            style={{ marginBottom: 8 }}
            type="password"
            value={editingData?.password || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                password: e.target.value,
              }))
            }
          />
          <Select
            style={{ marginBottom: 8, marginRight:5 }}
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
            style={{ marginBottom: 8, marginRight:5 }}
            value={editingData?.region || ""}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                region: value,
              }))
            }
          >
            {regionsOptions.map((regions, index) => (
              <Option key={index} value={regions}>
                {regions}
              </Option>
            ))}
          </Select>

          <Select
            style={{ marginBottom: 8, marginRight:5, width: "30%" }}
            value={editingData?.area || ""}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                area: value,
              }))
            }
          >
            {areasOptions.map((areas, index) => (
              <Option key={index} value={areas}>
                {areas}
              </Option>
            ))}
          </Select>

          <Select
            style={{ marginBottom: 8, marginRight:5, width: "30%" }}
            value={editingData?.branchs || ""}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                branchs: value,
              }))
            }
          >
            {branchsOptions.map((branchs, index) => (
              <Option key={index} value={branchs}>
                {branchs}
              </Option>
            ))}
          </Select>

          <Select
            style={{ marginBottom: 8, marginRight:5, width: "30%" }}
            value={editingData?.roles || ""}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                roles: value,
              }))
            }
          >
            {roleOptions.map((role, index) => (
              <Option key={index} value={role}>
                {role}
              </Option>
            ))}
          </Select>

          <Select
            style={{ marginBottom: 8, marginRight:5, width: "30%" }}
            value={editingData?.levels || ""}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                levels: value,
              }))
            }
          >
            {levelOptions.map((level, index) => (
              <Option key={index} value={level}>
                {level}
              </Option>
            ))}
          </Select>
        </Modal>
      </header>
    </div>
  );
};

export default UsersPage;
