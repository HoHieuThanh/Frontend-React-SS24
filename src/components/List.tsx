import React from 'react';
import { Table, Tag } from 'antd';
import type { TableProps } from 'antd';

interface DataType {
  key: string;
  name: string;
  price: number;
  status: string;
}

const columns: TableProps<DataType>['columns'] = [
  {
    title: 'Tên chủ hộ',
    dataIndex: 'name',
    key: 'name',
    render: (text) => <a>{text}</a>,
  },
  {
    title: 'Số tiền',
    dataIndex: 'price',
    key: 'price',
  },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => (
      <Tag color={status === "Đã thanh toán" ? "blue" : "yellow"}>{status}</Tag>
    )
  },
  {
    title: 'Hành động',
    key: 'action',
    dataIndex: 'action',
    render: () => (
      <>
        {
            <Tag color={"red"} className='cursor-pointer px-3'>
                Xóa
            </Tag>
        }
        {   <Tag color={"blue"} className='cursor-pointer px-3'>
                Sửa
            </Tag>
        }
      </>
    ),
  },
];

const data: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    price: 32,
    status: 'Đã thanh toán',
  },
  {
    key: '2',
    name: 'Jim Green',
    price: 42,
    status: 'Chưa thanh toán',
  },
  {
    key: '3',
    name: 'Joe Black',
    price: 32,
    status: 'Đã thanh toán',
  },
];

const List: React.FC = () => 
  <div className="mt-6 p-6 bg-white rounded-lg shadow-md flex flex-col gap-6">
    <p className='font-medium'>Danh sách hóa đơn</p>
    <Table<DataType> columns={columns} dataSource={data}/>
  </div>
export default List;