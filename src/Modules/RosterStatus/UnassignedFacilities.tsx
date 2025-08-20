import { GrPrevious } from "react-icons/gr"
import { PrimeButton } from "../../Components/buttons"
import { Heading } from "../../Components/Heading"
import { useNavigate } from "react-router-dom"
import DataTable, { type ColumnType } from "../../Components/Table/DataTable"



const data = [
    {
        id: 1,
        district: 'Sargodha',
        facility_name: 'Simple',
        facility_type: 'Complex',
        facility_id: '1112222',
        facility_status: 'active'
    }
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
        title: "Facility Status",
        dataIndex: 'facility_status',
        key: "facility_status",
    },

];




const UnassignedFacilities = () => {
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
                    icon={<GrPrevious className="text-[12px]" />}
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
                    Unassigned facilities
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


export default UnassignedFacilities