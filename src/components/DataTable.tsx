import React, { useState } from 'react';
import { Table, Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Container, StyledCard, ButtonWrapper, TableWrapper, Title } from '../styles';

// Template: Define your data type interface
interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  email: string;
}

const DataTable: React.FC = () => {
  // Template: Initialize with empty array or your data
  const [dataSource, setDataSource] = useState<DataType[]>([]);
  
  // Template: Example data (uncomment to use)
  // const [dataSource, setDataSource] = useState<DataType[]>([
  //   {
  //     key: '1',
  //     name: 'John Doe',
  //     age: 32,
  //     address: 'New York, USA',
  //     email: 'john@example.com',
  //   },
  // ]);

  // Template: Define your table columns
  const columns: ColumnsType<DataType> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button type="link" onClick={() => handleEdit(record)}>
          Edit
        </Button>
      ),
    },
  ];

  // Template: Add your handler functions
  const handleEdit = (record: DataType) => {
    console.log('Edit:', record);
    // Add your edit logic here
  };

  const handleAdd = () => {
    // Template: Customize add logic
    const newRecord: DataType = {
      key: String(dataSource.length + 1),
      name: 'New User',
      age: 25,
      address: 'City, Country',
      email: 'newuser@example.com',
    };
    setDataSource([...dataSource, newRecord]);
  };

  const handleDelete = () => {
    // Template: Customize delete logic
    if (dataSource.length > 0) {
      setDataSource(dataSource.slice(0, -1));
    }
  };

  const handleRefresh = () => {
    console.log('Refresh clicked');
    // Template: Add refresh logic (e.g., fetch data from API)
  };

  return (
    <Container>
      <StyledCard>
        <Title>Data Table Template</Title>
        <ButtonWrapper>
          <Button type="primary" onClick={handleAdd}>
            Add Row
          </Button>
          <Button danger onClick={handleDelete}>
            Delete Last Row
          </Button>
          <Button onClick={handleRefresh}>
            Refresh
          </Button>
        </ButtonWrapper>
        <TableWrapper>
          <Table
            columns={columns}
            dataSource={dataSource}
            pagination={{ pageSize: 5 }}
          />
        </TableWrapper>
      </StyledCard>
    </Container>
  );
};

export default DataTable;

