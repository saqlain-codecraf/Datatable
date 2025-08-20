import { Chip } from "../../../Components/Chip/Chip";
import { Heading } from "../../../Components/Heading"
import type { ColumnType } from "../../../Components/Table/DataTable";
import DataTable from "../../../Components/Table/DataTable";
import { AttendanceDataExportFilters } from "./AttendanceDataExportFilters"


const data = [
    {
        id: '1',
        roster_id:'101',
        date_of_visit:'28-02-2025',
        time_of_visit:'12:35:00',
        facility_id:'124565',
        facility_name:'RHSCA DHQ',
        district:'Gujrat',
        name:'Maryam Nawaz',
        cnic:'344021611290-9',
        designation:'01',
        department:'0',
        user_id:'11',
        reason:'0'
    },
    {
        id: '2',
        roster_id:'102',
        date_of_visit:'2-02-2025',
        time_of_visit:'12:00:00',
        facility_id:'124000',
        facility_name:'RHSCA',
        district:'Jhelum',
        name:'Simple',
        cnic:'344021614565-9',
        designation:'02',
        department:'0',
        user_id:'1',
        reason:'0'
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
        title: "Roster ID",
        dataIndex: 'roster_id',
        key: "roster_id",
        filter: true,
        sort: true,
    },
    {
        title: "Date of Visit",
        dataIndex: 'date_of_visit',
        key: "date_of_visit",
    },
    {
        title: "Time of Visit",
        dataIndex: 'time_of_visit',
        key: "time_of_visit",
    },
    {
        title: "Facility ID",
        dataIndex: 'facility_id',
        key: "facility_id",
    },
    {
        title: "Facility Name",
        dataIndex: 'facility_name',
        key: "facility_name",
    },
    {
        title: "District",
        dataIndex: 'district',
        key: "district",
    },
    {
        title: "Name",
        dataIndex: 'name',
        key: "name",
    },
    {
        title: "CNIC",
        dataIndex: 'cnic',
        key: "cnic",
        render:(v:string) => <Chip color="success" >{v}</Chip>
    },
    {
        title: "Designation",
        dataIndex: 'designation',
        key: "designation",
    },
    {
        title: "Department",
        dataIndex: 'department',
        key: "department",
    },
    {
        title: "User ID",
        dataIndex: 'user_id',
        key: "user_id",
    },
    {
        title: "Reason",
        dataIndex: 'reason',
        key: "reason"
    },
    
];

const AttendanceDataExport = () => {
    return (
        <div className="w-full" >
            <Heading size="sm" >Attendance Data Export</Heading>

            <div
                className="w-full mt-4"
            >
                <AttendanceDataExportFilters
                    onSearch={(data) => console.log("Search filters:", data)}
                />
            </div>

            <div
                className="w-full mt-4"
            >
                <DataTable
                    data={data}
                    columns={columns}
                    selectable
                />
            </div>
        </div>
    )
}


export default AttendanceDataExport