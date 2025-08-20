import React from "react";
import { Heading } from "../../Components/Heading";
import { RosterManagementFilters } from "./RosterManagementFilters";

const DataTable = React.lazy(() => import("../../Components/Table/DataTable"));

const RosterManagement: React.FC = () => {
  //   const [selected, setSelected] = useState<any[]>([]);

  const data = [
    {
      id: "a",
      employee_id: { name: "employee" },
      book_id: { book_name: "Simple too" },
      issued_date: new Date().toISOString(),
      due_date: new Date().toISOString(),
    },
    {
      id: "b",
      employee_id: { name: "John" },
      book_id: { book_name: "Complex too" },
      issued_date: new Date().toISOString(),
      due_date: new Date().toISOString(),
    },
    {
      id: "c",
      employee_id: { name: "Jimmy" },
      book_id: { book_name: "Simple too" },
      issued_date: new Date().toISOString(),
      due_date: new Date().toISOString(),
    },
    {
      id: "d",
      employee_id: { name: "employee" },
      book_id: { book_name: "Complex too" },
      issued_date: new Date().toISOString(),
      due_date: new Date().toISOString(),
    },
  ];

  const columns = [
    {
      title: "#",
      dataIndex: "id",
      key: "id",
      sort: true,
    },
    {
      title: "Book",
      dataIndex: ["book_id", "book_name"],
      key: "book_id",
      filter: true,
      sort: true,
    },

    {
      title: "Employee",
      dataIndex: ["employee_id", "name"],
      key: "employee_id",
      sort: true,
    },
    {
      title: "Issued Date",
      dataIndex: "issued_date",
      key: "issued_date",
    },
    {
      title: "Return Due Date",
      dataIndex: "due_date",
      key: "due_date",
    },
    {
      title: "Actions",
      key: "action",
      dataIndex: "action",
      // render: (text: any, record: any) => (
      //     <div>
      //         <button>
      //             edit
      //         </button>
      //     </div>
      // ),
    },
  ];

  return (
    <div className="w-full">
      <Heading size="sm">Roster Management</Heading>

      <div className="w-full mt-4">
        <RosterManagementFilters
          onSearch={(data) => console.log("Search filters:", data)}
        />
      </div>

      <div className="w-full mt-4 h-[calc(100vh-200px)] overflow-auto">
        <DataTable
          columns={columns}
          data={data}
          selectable
          //   onSelectionChange={(_, rows) => setSelected(rows)}
        />
      </div>
    </div>
  );
};

export default RosterManagement;
