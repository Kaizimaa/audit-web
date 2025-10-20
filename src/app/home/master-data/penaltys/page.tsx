'use client'
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Table, Input, Button, Modal } from 'antd';
import { useState } from 'react';

interface DataItem {
  key: number;
  no:number;
  penalty: string;
}

const PenaltyPage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingData, setEditingData] = useState<DataItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newPenaltyName, setNewPenaltyName] = useState('');
  const [dataSource, setDataSource] = useState<DataItem[]>([
    {
      key: 1,
      no: 1,
      penalty: 'Tendangan Penalty',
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
      title: 'Sanksi',
      dataIndex: 'penalty',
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
      penalty: newPenaltyName, 
    };
    setDataSource([...dataSource, newData]);
    setIsAdding(false); 
    setNewPenaltyName(''); 
  };

  return (
    <div>
    <header>
      <Button type="primary"
      style={{ backgroundColor: "#00008b", color: "white", marginBottom: 10 }}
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
          onCancel={() => {setIsAdding(false); setNewPenaltyName('');}}
          onOk={handleAddData}
        >
          <Input placeholder="Input Sanksi"
            value={newPenaltyName}
            onChange={(e) => setNewPenaltyName(e.target.value)} />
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
          value={editingData?.penalty || ''}
          onChange={e => setEditingData(prevData => ({ ...prevData!, penalty: e.target.value }))}
        />
      </Modal>
    </header>
  </div>
  );
};

export default PenaltyPage;
