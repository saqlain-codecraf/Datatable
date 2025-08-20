import * as XLSX from 'xlsx';

export const exportToExcel = (data: any[], columns: { title: string; dataIndex?: string | string[] }[], fileName: string) => {
  const exportableData = data.map((item) => {
    const row: any = {};
    columns.forEach((col) => {
      if (!col.dataIndex) return;
      const value = Array.isArray(col.dataIndex)
        ? col.dataIndex.reduce((obj, key) => obj?.[key], item)
        : item[col.dataIndex];
      row[col.title] = value;
    });
    return row;
  });

  const worksheet = XLSX.utils.json_to_sheet(exportableData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

export const exportToCSV = (data: any[], columns: { title: string; dataIndex?: string | string[] }[], fileName: string) => {
  const exportableData = data.map((item) => {
    const row: any = {};
    columns.forEach((col) => {
      if (!col.dataIndex) return;
      const value = Array.isArray(col.dataIndex)
        ? col.dataIndex.reduce((obj, key) => obj?.[key], item)
        : item[col.dataIndex];
      row[col.title] = value;
    });
    return row;
  });

  const worksheet = XLSX.utils.json_to_sheet(exportableData);
  const csv = XLSX.utils.sheet_to_csv(worksheet);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.setAttribute('download', `${fileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
