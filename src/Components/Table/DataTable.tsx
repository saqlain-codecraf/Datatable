import React, { useMemo, useState } from 'react';
import { Table, Input, Checkbox, Select, Button, Pagination } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { SearchOutlined } from '@ant-design/icons';
import _ from 'lodash';
import './DataTable.css'; // For custom styling if needed
import { exportToCSV, exportToExcel } from '../../Utils/ExportUtils'; // Adjust the import path as needed
import { EllipsisOutlined } from '@ant-design/icons';
import { Dropdown, Menu } from 'antd';

const { Option } = Select;

export type ColumnType = {
  key: string;
  title: string;
  dataIndex?: string | string[];
  filter?: boolean;
  filters?: { text: string; value: string }[];
  sort?: boolean;
  render?: (value: any, record: any, index: number) => React.ReactNode;
};

type ReusableTableProps = {
  data: any[];
  columns: ColumnType[];
  selectable?: boolean;
  onSelectionChange?: (selectedRowKeys: React.Key[], selectedRows: any[]) => void;
  onSaveChanges?: () => void;
};

const DataTable: React.FC<ReusableTableProps> = ({
  data,
  columns,
  selectable = false,
  onSelectionChange,
  onSaveChanges,
}) => {
  const [searchText, setSearchText] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const getValue = (row: any, dataIndex?: string | string[]) => {
    if (!dataIndex) return undefined;
    return Array.isArray(dataIndex) ? _.get(row, dataIndex) : row[dataIndex];
  };

  const handleSelectAllChange = (checked: boolean) => {
    const newSelectedKeys = checked ? data.map((item) => item.id) : [];
    setSelectedRowKeys(newSelectedKeys);
    const selectedRows = data.filter((item) => newSelectedKeys.includes(item.id));
    onSelectionChange?.(newSelectedKeys, selectedRows);
  };

  const handleRowCheckboxChange = (checked: boolean, row: any) => {
    const key = row.id;
    const newSelectedKeys = checked
      ? [...selectedRowKeys, key]
      : selectedRowKeys.filter((k) => k !== key);
    setSelectedRowKeys(newSelectedKeys);
    const selectedRows = data.filter((item) => newSelectedKeys.includes(item.id));
    onSelectionChange?.(newSelectedKeys, selectedRows);
  };

  const onGlobalSearch = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearchText(e.target.value.toLowerCase());

  const filteredData = useMemo(() => {
    if (!searchText) return data;
    return data.filter((item) =>
      columns.some((col) => {
        const val = getValue(item, col.dataIndex);
        return val?.toString().toLowerCase().includes(searchText);
      })
    );
  }, [searchText, data, columns]);

  const pagedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const total = filteredData.length;
  const from = total === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const to = Math.min(from + pageSize - 1, total);

  const processedColumns: ColumnsType<any> = useMemo(() => {
    return columns.map((col, idx) => {
      const { dataIndex } = col;

      const baseCol: any = {
        key: col.key,
        dataIndex,
        title: col.title,
      };

      if (selectable && idx === 0) {
        baseCol.title = (
          <div className="flex items-center gap-2">
            <Checkbox
              checked={selectedRowKeys.length === data.length && data.length > 0}
              indeterminate={
                selectedRowKeys.length > 0 && selectedRowKeys.length < data.length
              }
              onChange={(e) => handleSelectAllChange(e.target.checked)}
            />
            <span>{col.title}</span>
          </div>
        );

        baseCol.render = (value: any, row: any, index: number) => (
          <div className="flex items-center gap-2">
            <Checkbox
              checked={selectedRowKeys.includes(row.id)}
              onChange={(e) => handleRowCheckboxChange(e.target.checked, row)}
            />
            {col.render
              ? col.render(value, row, index)
              : getValue(row, dataIndex)?.toString()}
          </div>
        );
      } else if (col.render) {
        baseCol.render = col.render;
      }

      if (col.sort && dataIndex) {
        baseCol.sorter = (a: any, b: any) => {
          const aVal = getValue(a, dataIndex);
          const bVal = getValue(b, dataIndex);
          return (aVal ?? '').toString().localeCompare((bVal ?? '').toString());
        };
      }

      if (col.filter && dataIndex) {
        let uniqueOptions = col.filters;

        if (!uniqueOptions) {
          const valuesSet = new Set(
            data.map((row) => getValue(row, dataIndex)?.toString() || '')
          );
          uniqueOptions = Array.from(valuesSet)
            .filter(Boolean)
            .map((val) => ({ text: val, value: val }));
        }

        baseCol.filters = uniqueOptions;
        baseCol.onFilter = (value: string, record: any) =>
          getValue(record, dataIndex)?.toString().toLowerCase().includes(value.toLowerCase());
      }

      return baseCol;
    });
  }, [columns, data, selectedRowKeys, selectable]);

  return (
    <div className="table-wrapper space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center gap-4 flex-wrap">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-[12px] text-[#4B5563]">Show</span>
          <Select
            value={pageSize}
            onChange={(value) => {
              setPageSize(value);
              setCurrentPage(1);
            }}
            size="small"
            style={{ width: '60px', height: '28px' }}
          >
            {[10, 15, 20].map((val) => (
              <Option key={val} value={val}>
                {val}
              </Option>
            ))}
          </Select>

          <Input
            allowClear
            placeholder="Search..."
            prefix={<SearchOutlined />}
            onChange={onGlobalSearch}
            style={{
              width: 200,
              height: '30px',
              borderRadius: '6px',
              fontSize: '12px',
            }}
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="primary"
            size="small"
            onClick={onSaveChanges}
            style={{
              height: '28px',
              borderRadius: '6px',
              fontSize: '12px',
            }}
          >
            Save Changes
          </Button>

          <Dropdown
            placement="bottomRight"
            trigger={['click']}
            overlay={
              <Menu>
                <Menu.Item key="csv" onClick={() => exportToCSV(pagedData, columns, 'exported-data')}>
                  Export as CSV
                </Menu.Item>
                <Menu.Item key="excel" onClick={() => exportToExcel(pagedData, columns, 'exported-data')}>
                  Export as Excel
                </Menu.Item>
              </Menu>
            }
          >
            <Button
              size="small"
              shape="circle"
              icon={<EllipsisOutlined />}
              style={{
                height: '28px',
                width: '28px',
                padding: 0,
                borderRadius: '6px',
                fontSize: '16px',
              }}
            />
          </Dropdown>
        </div>

      </div>


      {/* Table */}
      <Table
        rowKey="id"
        columns={processedColumns}
        dataSource={pagedData}
        pagination={false}
        bordered
        className="custom-ant-table"
        rowClassName={(_, index) => (index % 2 === 0 ? 'even-row' : 'odd-row')}
        size='small'
      />

      {/* Footer */}
      <div className="flex justify-between items-center">
        <div>
          Showing <b>{from}</b> to <b>{to}</b> of <b>{total}</b> entries
        </div>
        <Pagination
          current={currentPage}
          pageSize={pageSize}
          total={total}
          onChange={setCurrentPage}
          showSizeChanger={false}
          size="small"
        />
      </div>
    </div>
  );
};

export default DataTable;
