import { GrPrevious } from "react-icons/gr"
import { PrimeButton } from "../../Components/buttons"
import { Heading } from "../../Components/Heading"
import { useNavigate } from "react-router-dom"
import DataTable, { type ColumnType } from "../../Components/Table/DataTable"
import { Chip } from "../../Components/Chip/Chip"




const data = [
    {
        id: 1,
        district: 'Sargodha',
        facility_name: 'Simple',
        facility_type: 'Complex',
        facility_id: '1112222',
        roster_id: "343434",
        assigned_to: 'Faisal Junaid',
        planned_date: '2025-07-09',
        actual_visit: '2025-05-09',
        shift: 'Morning',
        report: 'File'
    },
    {
        id: 2,
        district: 'Jhelum',
        facility_name: 'FBER',
        facility_type: 'Complex',
        facility_id: '1112222',
        roster_id: "343434",
        assigned_to: 'Faisal Junaid',
        planned_date: '2025-07-09',
        actual_visit: '2025-05-09',
        shift: 'Night',
        report: 'File'
    },
    {
        id: 1,
        district: 'Sargodha',
        facility_name: 'Simple',
        facility_type: 'Complex',
        facility_id: '1112222',
        roster_id: "343434",
        assigned_to: 'Faisal Junaid',
        planned_date: '2025-07-09',
        actual_visit: '2025-05-09',
        shift: 'Morning',
        report: 'File'
    },
    {
        id: 2,
        district: 'Jhelum',
        facility_name: 'FBER',
        facility_type: 'Complex',
        facility_id: '1112222',
        roster_id: "343434",
        assigned_to: 'Faisal Junaid',
        planned_date: '2025-07-09',
        actual_visit: '2025-05-09',
        shift: 'Night',
        report: 'File'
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
        title: "District",
        dataIndex: 'district',
        key: "district",
        filter: true,
        sort: true,
    },
    {
        title: "Facility Name",
        dataIndex: 'facility_name',
        key: "facility_name",
    },
    {
        title: "Facility Type",
        dataIndex: 'facility_type',
        key: "facility_type",
    },
    {
        title: "Facility ID",
        dataIndex: 'facility_id',
        key: "facility_id",
    },
    {
        title: "Roster ID",
        dataIndex: 'roster_id',
        key: "roster_id",
    },
    {
        title: "Assigned To",
        dataIndex: 'assigned_to',
        key: "assigned_to",
    },
    {
        title: "Planned Date",
        dataIndex: 'planned_date',
        key: "planned_date",
    },
    {
        title: "Actual Visit",
        dataIndex: 'actual_visit',
        key: "actual_visit",
        render: (v: string) => <Chip color="success"  > {v} </Chip>
    },
    {
        title: "Shift",
        dataIndex: 'shift',
        key: "shift",
    },
    {
        title: "Report",
        dataIndex: 'report',
        key: "report",
    },


];







const LateSubmittedRosters = () => {
    const navigate = useNavigate()
    return (
        <div
            className="w-full"
        >
            <div
                className="flex items-center"
            >
                <PrimeButton
                    shape="circle"
                    icon={<GrPrevious className="text-[12px]"/>}
                    style={{
                        width: '24px',
                        marginRight: '12px',
                        backgroundColor: 'transparent',
                        border: 'none'
                    }}
                    onClick={() => navigate(-1)}
                />
                <Heading
                    size="sm"
                >
                    Late Submitted rosters
                </Heading>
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


export default LateSubmittedRosters