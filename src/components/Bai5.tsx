import React from 'react';
import { Table, Button } from 'antd';
import type { TableColumnsType } from 'antd';

interface DataType {
  key: string;
  stt: number;
  maSinhVien: string;
  tenSinhVien: string;
  ngaySinh: string;
  email: string;
  trangThai: string;
}

const dataSource: DataType[] = [
  {
    key: '1',
    stt: 1,
    maSinhVien: 'SV001',
    tenSinhVien: 'Nguyễn Văn A',
    ngaySinh: '21/12/2023',
    email: 'nva@gmail.com',
    trangThai: 'Đang hoạt động',
  },
  {
    key: '2',
    stt: 2,
    maSinhVien: 'SV002',
    tenSinhVien: 'Nguyễn Thị B',
    ngaySinh: '21/11/2022',
    email: 'ntb@gmail.com',
    trangThai: 'Ngưng hoạt động',
  },
  {
    key: '3',
    stt: 3,
    maSinhVien: 'SV003',
    tenSinhVien: 'Trần Văn C',
    ngaySinh: '15/10/2021',
    email: 'tvc@gmail.com',
    trangThai: 'Đang hoạt động',
  },
  {
    key: '4',
    stt: 4,
    maSinhVien: 'SV004',
    tenSinhVien: 'Lê Thị D',
    ngaySinh: '10/09/2020',
    email: 'ltd@gmail.com',
    trangThai: 'Ngưng hoạt động',
  },
];

const columns: TableColumnsType<DataType> = [
  { title: 'STT', dataIndex: 'stt', key: 'stt', align: 'center' },
  { title: 'Mã sinh viên', dataIndex: 'maSinhVien', key: 'maSinhVien', align: 'center' },
  { title: 'Tên sinh viên', dataIndex: 'tenSinhVien', key: 'tenSinhVien', align: 'center' },
  { title: 'Ngày sinh', dataIndex: 'ngaySinh', key: 'ngaySinh', align: 'center' },
  { title: 'Email', dataIndex: 'email', key: 'email', align: 'center' },
  {
    title: 'Trạng thái',
    dataIndex: 'trangThai',
    key: 'trangThai',
    align: 'center',
    render: (text) => (
      <span style={{ color: text === 'Đang hoạt động' ? 'green' : 'red' }}>{text}</span>
    ),
  },
  {
    title: 'Chức năng',
    key: 'action',
    align: 'center',
    render: () => (
      <>
        <Button type="link" style={{ padding: 0, marginRight: 8 }}>Chọn</Button>
        <Button type="link" style={{ padding: 0, marginRight: 8 }}>Sửa</Button>
        <Button type="link" style={{ padding: 0 }}>Xóa</Button>
      </>
    ),
  },
];

const App: React.FC = () => {
  return (
    <div>
        <div style={{display: 'flex',flexDirection: 'column',justifyContent: 'flex-end',alignItems: 'flex-end'}}>
                <button style={{color: "white",backgroundColor: "blue",width: '190px',marginBottom: '20px'}}>Thêm mới sinh viên</button>
            <div style={{marginBottom: '20px'}}>
                <select name="" id="" style={{marginRight: '20px',padding: '10px',borderRadius: '5px'}}>
                    <option value="">Sắp xếp theo tuổi</option>
                </select>
                <input style={{padding: '10px',borderRadius: '5px'}} type="text" placeholder='Tìm kiếm từ khóa theo tên hoặc email' />
            </div>
        </div>
        <Table
        columns={columns}
        dataSource={dataSource}
        bordered
        pagination={{ pageSize: 2 }} 
    />
    </div>
  );
};

export default App;