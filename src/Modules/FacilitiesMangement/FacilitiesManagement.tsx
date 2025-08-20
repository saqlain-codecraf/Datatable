import { Heading } from "../../Components/Heading"
import DataTable, { type ColumnType } from "../../Components/Table/DataTable"



const data = [
  {
    id:'1',
    name:'Simple',
    facility_id:'111',
    dhis_code:'40',
    department:'50',
    type:'50',
    division:'20',
    district:'2',
    tehsil:'0',
    uc:'0',
    status:'active'
  },
  {
    id:'1',
    name:'Complex',
    facility_id:'222',
    dhis_code:'400',
    department:'0',
    type:'1',
    division:'2',
    district:'0',
    tehsil:'0',
    uc:'0',
    status:'active'
  },
]



const columns: ColumnType[] = [
  {
    title: "#",
    dataIndex: "id",
    key: "id",
    sort: true
  },
  {
    title: "Name",
    dataIndex: 'name',
    key: "name",
    filter: true,
    sort: true,
  },
  {
    title: "Facility ID",
    dataIndex: 'facility_id',
    key: "facility_id",
    filter: true,
    sort: true,
  },
  {
    title: "Dhis Code",
    dataIndex: 'dhis_code',
    key: "dhis_code",
  },
  {
    title: "Department",
    dataIndex: 'department',
    key: "department",
  },
  {
    title: "Type",
    dataIndex: 'type',
    key: "type",
  },
  {
    title: "Division",
    dataIndex: 'division',
    key: "division",
  },
  {
    title: "District",
    dataIndex: 'district',
    key: "district",
  },
  {
    title: "Tehsil",
    dataIndex: 'tehsil',
    key: "tehsil",
  },
  {
    title: "UC",
    dataIndex: 'uc',
    key: "uc",
  },
  {
    title: "Status",
    dataIndex: 'status',
    key: "status",
  },
  {
    title: "Actions",
    key: "action",
    dataIndex: "action",
    render: (_: any,) => (
      <div>
        <button>
          edit
        </button>
      </div>
    ),
  },
];


const FacilitiesManagement = () => {
    return (
        <div
            className="w-full"
        >
            <Heading
                size="sm"
            >
                Facilities Management
            </Heading>

            <div
                className="w-full mt-4"
            >
                <DataTable
                    data={data}
                    columns={columns}
                />
            </div>
        </div>
    )
}


export default FacilitiesManagement