export interface TypeUsers {
  key: string;
  fullname: string;
  username: number;
  email: string;
  password: string;
  main_office: string;
  region_office: string;
  area_office: string;
  branch_office: string;
  level: string;
  role: string;
  initial_name: string;
  is_active: boolean;
  is_delete: boolean;

}
export const ColumnsUsers = [
  {
    title: 'Nama Lengkap',
    dataIndex: 'fullname',
  },
  {
    title: 'Nama Pengguna',
    dataIndex: 'username',
  },
  {
    title: 'Kode Nama',
    dataIndex: 'initial_name',
  },
  {
    title: 'Email',
    dataIndex: 'email',
  },
  {
    title: 'Password',
    dataIndex: 'password',
  },
  {
    title: 'Kantor Pusat',
    dataIndex: 'main_office',
  },
  {
    title: 'Area',
    dataIndex: 'region_office',
  },
  {
    title: 'KCU',
    dataIndex: 'area_office',
  },
  {
    title: 'KCP',
    dataIndex: 'branch_office',
  },
  {
    title: 'KCP',
    dataIndex: 'branch_office',
  },
  {
    title: 'Tingkatan',
    dataIndex: 'levels',
  },
  {
    title: 'Peran',
    dataIndex: 'role',
  },
]