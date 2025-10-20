'use client'
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Table, Input, Button, Modal } from 'antd';
import { useState } from 'react';

interface DataItem {
  key: number;
  no:number;
  mainOffice: string;
}

const MainOfficePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingData, setEditingData] = useState<DataItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newOfficeName, setNewOfficeName] = useState('');
  const [dataSource, setDataSource] = useState<DataItem[]>([
    {
      key: 1,
      no: 1,
      mainOffice: 'CMS Maju Sejahtera',
    },
  ]);

  const columns = [
     {
      key: '1',
      title: 'No',
      dataIndex: 'no',
      editable: true,
    },
    {
      key: '2',
      title: 'Kantor Utama',
      dataIndex: 'mainOffice',
      editable: true,
    },
    {
      key: '3',
      title: 'Action',
      dataIndex: 'action',
      render: (text: string, record: DataItem) => (
        <>
          <EditOutlined style={{ color: '', cursor: 'pointer', marginRight: 8 }} onClick={() => Edit(record)} />
          <DeleteOutlined style={{ color: 'red', cursor: 'pointer', marginLeft: 8 }} onClick={() => Delete(record.key)} />
        </>
      ),
    },
  ];

  const Delete = (key: number) => {
    Modal.confirm({
      title: 'Apakah Yakin Data Ini Akan Dihapus ?',
      okText : 'Ya',
      cancelText : 'Tidak',
      okType : 'danger',
      onOk: () => {
        setDataSource(prevDataSource => prevDataSource.filter(item => item.key !== key));
      }
    })
    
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
      mainOffice: newOfficeName, 
    };
    setDataSource([...dataSource, newData]);
    setIsAdding(false); 
    setNewOfficeName(''); 
  };

  return (
    <div>
    <header>
      <Button type="primary"
      style={{ backgroundColor: "#00008b", color: "white" }}
      onClick={AddData} icon={<PlusOutlined />}>Tambah Data</Button>
      <Table
        dataSource={dataSource}
        columns={columns}
        pagination={false}
      />
      <Modal
          title="Tambah Data"
          open={isAdding}
          okText="Simpan"
          okButtonProps={{ style: { backgroundColor: '#00008b', color: 'white' } }}
          cancelText="Batal"
          onCancel={() => {setIsAdding(false); setNewOfficeName('');}}
          onOk={handleAddData}
        >
          <Input placeholder="Nama Kantor"
            value={newOfficeName}
            onChange={(e) => setNewOfficeName(e.target.value)} />
        </Modal>
      <Modal
        title="Edit Data"
        open={isEditing}
        okText="Simpan"
        okButtonProps={{ style: { backgroundColor: '#00008b', color: 'white' } }}
        cancelText="Batal"
        onCancel={() => resetEdit()}
        onOk={() => {
          setDataSource(prevDataSource => prevDataSource.map((data) => {
            if (data.key === editingData!.key) {
              return { ...data, ...editingData! };
            } else {
              return data;
            }
          }));
          resetEdit();
        }}
      >
        <Input
          value={editingData?.mainOffice || ''}
          onChange={e => setEditingData(prevData => ({ ...prevData!, mainOffice: e.target.value }))}
        />
      </Modal>
    </header>
  </div>
  );
};

export default MainOfficePage;
