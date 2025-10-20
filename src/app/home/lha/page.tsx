"use client";
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Table, Input, Button, Modal, Select, Radio, Tag, Space } from "antd";
import { useRouter } from "next/navigation";
import { useState, useRef, RefObject } from "react";
import "./lha.module.css";
import type { GetRef, TableColumnType, TableProps } from 'antd';
import { FilterDropdownProps } from "antd/es/table/interface";
import Highlighter from 'react-highlight-words';

interface DataItem {
  key: number;
  no: number;
  fullName: string;
  region: string;
  caseCategory: string;
  cases: string;
  description: string;
  temporaryRecomendation: string;
  permanentRecomendation: string;
  status: string;
  branchs: string;
  search: string;
}
type DataIndex = keyof DataItem;
type InputRef = GetRef<typeof Input>;
type OnChange = NonNullable<TableProps<DataItem>['onChange']>;
type Filters = Parameters<OnChange>[1];

const LHAPage = () => {
  const Router = useRouter();

  const [isEditing, setIsEditing] = useState(false);
  const [editingData, setEditingData] = useState<DataItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [searchValue, setSearchValue] = useState<string>("");
  const [newBranchName, setNewBranchName] = useState("");
  const [newCaseCategory, setNewCaseCategory] = useState("");
  const [newFullName, setNewFullName] = useState("");
  const [newCases, setNewCases] = useState("");
  const [newDescriptions, setNewDescriptions] = useState("");
  const [newTemporary, setNewTemporary] = useState("");
  const [newPermanent, setNewPermanent] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [searchOption, setSearchOption] = useState("");
  const [searchText, setSearchText] = useState("");
  const [filteredInfo, setFilteredInfo] = useState<Filters>({});
  const [searchedColumn, setSearchedColumn] = useState("");
  const searchInput = useRef<InputRef>(null);
  const [newRegionsName, setNewRegionsName] = useState("");
  const [dataSource, setDataSource] = useState<DataItem[]>([
    {
      key: 1,
      no: 1,
      fullName: "Muhammad Aziz",
      cases: "NET",
      caseCategory:
        "Tugas dan tanggung jawab terkait penginputan data demo booking",
      description: "-",
      temporaryRecomendation: "-",
      permanentRecomendation: "-",
      region: "Area - 01",
      status: "To Do",
      branchs: "Ciamis",
      search: "ada",
    },
  ]);


  const clearFilters = () => {
    setFilteredInfo({});
  };
  
  const handleSearch = (
    selectedKeys: string[],
    confirm: FilterDropdownProps['confirm'],
    dataIndex: DataIndex,
  ) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };
  
    const handleReset = (clearFilters: () => void) => {
      clearFilters();
      setSearchText('');
    };
  
    const getColumnSearchProps = (dataIndex: DataIndex): TableColumnType<DataItem> => ({
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }:any) => (
        <div style={{ padding: 8 }} onKeyDown={(e) => e.stopPropagation()}>
          <Input
            ref={searchInput}
            placeholder={`Pencarian`}
            value={selectedKeys[0]}
            onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
            onPressEnter={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
            style={{ marginBottom: 8, display: 'block' }}
          />
          <Space>
            <Button
              type="primary"
              onClick={() => handleSearch(selectedKeys as string[], confirm, dataIndex)}
              icon={<SearchOutlined />}
              size="small"
              style={{ width: 90, backgroundColor: "#00008b", color: "white" }}
            >
              Cari
            </Button>
            <Button
              onClick={() => clearFilters && handleReset(clearFilters)}
              size="small"
              style={{ width: 90 }}
            >
              Reset
            </Button>
            <Button
              type="link"
              size="small"
              onClick={() => {
                close();
              }}
            >
              Batal
            </Button>
          </Space>
        </div>
      ),
      filterIcon: (filtered: boolean) => (
        <SearchOutlined style={{ color: filtered ? '#1677ff' : undefined }} />
      ),
      onFilter: (value, record) =>
        record[dataIndex]
          .toString()
          .toLowerCase()
          .includes((value as string).toLowerCase()),
      // onFilterDropdownOpenChange: (visible) => {
      //   if (visible) {
      //     setTimeout(() => searchInput.current?.select(), 100);
      //   }
      // },
      render: (text) =>
        searchedColumn === dataIndex ? (
          <Highlighter
            highlightStyle={{ backgroundColor: '#ffc069', padding: 0 }}
            searchWords={[searchText]}
            autoEscape
            textToHighlight={text ? text.toString() : ''}
          />
        ) : (
          text
        ),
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
    // {
    //   key: "5",
    //   title: "Status",
    //   dataIndex: "status",
    //   editable: true,
    //   render: (status: any) => (
    //     <Tag className={status === "To Do" ? "to-do-status" : ""}>{status}</Tag>
    //   ),
    // },
    {
      key: "5",
      title: "Action",
      dataIndex: "action",
      render: (record: DataItem) => (
        <>
          <Button
        type="primary"
        style={{ cursor: "pointer", marginRight: 15, backgroundColor: "#c4c4c4", color: "black" }}
        onClick={() => handlePreview(record)}
      >
        <EyeOutlined />
      </Button>
      <Button
        type="primary"
        style={{ cursor: "pointer", backgroundColor: "yellow", color: "black" }}
        onClick={() => Edit(record)}
      >
        <EditOutlined />
      </Button>
          {/* <DeleteOutlined
            style={{ color: "red", cursor: "pointer" }}
            onClick={() => Delete(record.key)}
          /> */}
        </>
      ),
    },
  ];

  const { Option } = Select;
  const searchOptions = [
    { label: "Ada", value: "ada" },
    { label: "Tidak Ada", value: "tidakAda" },
  ];
  const fullNameOptions = ["CMS Maju Sejahtera"];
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
  const casesOptions = ["NET", "CRD", "MKT", "HRD", "FIN", "GA", "LOG"];
  const categoryOptions = [
    "Tugas dan tanggung jawab terkait penginputan data demo booking",
    "Promotor tidak menginput LHD tiap kali selesai melakukan demo harian",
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

  const handleSearchOptionChange = (value: string) => {
    setSearchOption(value);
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
      fullName: newFullName,
      caseCategory: newCaseCategory,
      cases: newCases,
      status: newStatus,
      branchs: newBranchName,
      description: newDescriptions,
      temporaryRecomendation: newTemporary,
      permanentRecomendation: newPermanent,
      search: searchOption,
    };
    setDataSource([...dataSource, newData]);
    setIsAdding(false);
    setNewRegionsName("");
    setNewFullName("");
    setNewBranchName("");
    setNewStatus("");
  };

  const handlePreview = (record: DataItem) => {
    console.log("Preview data:", record);
    Router.push(`/home/lha/preview?id=${record.key}`);
  };

  //   const handlePreview = (record: DataItem) => {
  //     console.log("Preview data:", record);
  //     Modal.info({
  //       title: "Preview Data",
  //       content: (
  //         <div>
  //           <p>Auditor : {record.fullName}</p>
  //           <p>Area : {record.region}</p>
  //           <p>Cabang : {record.branchs}</p>
  //           <p>Divisi : {record.cases}</p>
  //           <p>Kategori SOP: {record.caseCategory}</p>
  //           <p>Uraian : {record.description}</p>
  //           <p>Rekomendasi Sementara : {record.temporaryRecomendation}</p>
  //           <p>Rekomendasi Permanen : {record.permanentRecomendation}</p>
  //           <p>Penelusuran : {record.search}</p>
  //         </div>
  //       ),
  //       onOk() {},
  //       onCancel() {},
  //     });
  //   };

  return (
    <div>
      <header>
        <Button
          type="primary"
          style={{
            backgroundColor: "#00008b",
            color: "white",
            marginBottom: 10,
          }}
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
          cancelText="Batal"
          okType="primary"
          okButtonProps={{
            style: { backgroundColor: "#00008b", color: "white" },
          }}
          onCancel={() => setIsAdding(false)}
          onOk={handleAddData}
        >
          <Input
            placeholder="Auditor"
            value={newFullName}
            readOnly
            style={{ marginBottom: 8 }}
          />
          <Input
            placeholder="Area"
            value={newRegionsName}
            readOnly
            style={{ marginBottom: 8, width: "47%", marginRight: 8 }}
          />
          <Input
            placeholder="Cabang"
            value={newBranchName}
            readOnly
            style={{ marginBottom: 8, width: "47%", marginRight: 8 }}
          />
          <Select
            style={{ width: "30%", marginBottom: 8 }}
            placeholder="Pilih Divisi"
            showSearch={false}
            allowClear={true}
            onChange={(value) => setNewCases(value)}
          >
            {casesOptions.map((cases, index) => (
              <Option key={index} value={cases}>
                {cases}
              </Option>
            ))}
          </Select>
          <Select
            style={{ width: "100%", marginBottom: 8 }}
            placeholder="Pilih Kategori SOP"
            showSearch={false}
            allowClear={true}
            onChange={(value) => setNewCaseCategory(value)}
          >
            {categoryOptions.map((category, index) => (
              <Option key={index} value={category}>
                {category}
              </Option>
            ))}
          </Select>
          <Input.TextArea
            style={{ marginBottom: 8 }}
            placeholder="Input Uraian"
            value={newDescriptions}
            onChange={(e) => setNewDescriptions(e.target.value)}
            autoSize={{ minRows: 3, maxRows: 6 }}
          />
          <Input
            style={{ marginBottom: 8 }}
            placeholder="Input Rekomendasi Sementara"
            value={newTemporary}
            onChange={(e) => setNewTemporary(e.target.value)}
          />
          <Input
            style={{ marginBottom: 8 }}
            placeholder="Input Rekomendasi Permanen"
            value={newPermanent}
            onChange={(e) => setNewPermanent(e.target.value)}
          />
          <div style={{ marginBottom: 16 }}>
            <p style={{ marginBottom: 8 }}>Penelusuran :</p>
            <Radio.Group
              style={{ marginBottom: 8 }}
              onChange={(e) => setSearchOption(e.target.value)}
              value={searchOption}
            >
              {searchOptions.map((option, index) => (
                <Radio.Button key={index} value={option.value}>
                  {option.label}
                </Radio.Button>
              ))}
            </Radio.Group>
          </div>
        </Modal>
        <Modal
          title="Edit Data"
          open={isEditing}
          onCancel={resetEdit}
          okText="Simpan"
          cancelText="Batal"
          okType="primary"
          okButtonProps={{
            style: { backgroundColor: "#00008b", color: "white" },
          }}
          onOk={() => {
            setDataSource((prevDataSource) =>
              prevDataSource.map((data) => {
                if (data.key === editingData!.key) {
                  return { ...data, ...editingData };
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
            placeholder="Auditor"
            value={editingData?.fullName || ""}
            readOnly
          />
          <Input
            style={{ marginBottom: 8, width: "47%", marginRight: 8 }}
            placeholder="Area"
            value={editingData?.region || ""}
            readOnly
          />
          <Input
            style={{ marginBottom: 8, width: "47%", marginRight: 8 }}
            placeholder="Cabang"
            value={editingData?.branchs || ""}
            readOnly
          />
          <Select
            style={{ width: "30%", marginBottom: 8, marginRight: 8 }}
            placeholder="Pilih Divisi"
            value={editingData?.cases || undefined}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                cases: value,
              }))
            }
            disabled
          >
            {casesOptions.map((cases, index) => (
              <Option key={index} value={cases}>
                {cases}
              </Option>
            ))}
          </Select>
          <Select
            style={{ width: "100%", marginBottom: 8 }}
            placeholder="Pilih Kategori SOP"
            value={editingData?.caseCategory || undefined}
            onChange={(value) =>
              setEditingData((prevData) => ({
                ...prevData!,
                caseCategory: value,
              }))
            }
            disabled
          >
            {categoryOptions.map((category, index) => (
              <Option key={index} value={category}>
                {category}
              </Option>
            ))}
          </Select>
          <Input.TextArea
            style={{ marginBottom: 8 }}
            value={editingData?.description || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                description: e.target.value,
              }))
            }
            autoSize={{ minRows: 3, maxRows: 6 }}
            placeholder="Input Uraian"
          />
          <Input
            style={{ marginBottom: 8 }}
            placeholder="Input Rekomendasi Sementara"
            value={editingData?.temporaryRecomendation || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                temporaryRecomendation: e.target.value,
              }))
            }
            readOnly
          />
          <Input
            style={{ marginBottom: 8 }}
            placeholder="Input Rekomendasi Permanen"
            value={editingData?.permanentRecomendation || ""}
            onChange={(e) =>
              setEditingData((prevData) => ({
                ...prevData!,
                permanentRecomendation: e.target.value,
              }))
            }
            readOnly
          />
          <div style={{ marginBottom: 16 }}>
            <p style={{ marginBottom: 8 }}>Penelusuran :</p>

            <Radio.Group
              value={editingData?.search || ""}
              onChange={(e) =>
                setEditingData((prevData) => ({
                  ...prevData!,
                  search: e.target.value,
                }))
              }
              disabled
            >
              {searchOptions.map((option, index) => (
                <Radio key={index} value={option.value}>
                  {option.label}
                </Radio>
              ))}
            </Radio.Group>
          </div>
        </Modal>
      </header>
    </div>
  );
};

export default LHAPage;
