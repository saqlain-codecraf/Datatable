import { Chip } from "../../Components/Chip/Chip";
import { Heading } from "../../Components/Heading"
import DataTable, { type ColumnType } from "../../Components/Table/DataTable"
import { FeedbackFilters } from "./FeedbackFilters"



const data = [
  {
    id:'1',
    user:'Simple',
    district:'Gujrat',
    feedback:'This is a simple feedback!',
    type:'complaint',
    date:'28-02-2025'
  },
  {
    id:'2',
    user:'Complex',
    district:'Jhehlum',
    feedback:'This is a complex feedback!',
    type:'complaint',
    date:'28-02-2025'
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
    title: "User",
    dataIndex: 'user',
    key: "user",
    filter: true,
    sort: true,
  },
  {
    title: "District",
    dataIndex: 'district',
    key: "district",
  },
  {
    title: "Feedback",
    dataIndex: 'feedback',
    key: "feedback",
  },
  {
    title: "Type",
    dataIndex: 'type',
    key: "type",
    render:(v:string) => <Chip color="success"  >{v}</Chip>
  },
  {
    title: "Date",
    dataIndex: 'date',
    key: "date",
  },
];



const Feedback = () => {
    return (
        <div className="w-full" >
            <Heading size="sm" >Roster Status</Heading>

            <div
                className="w-full mt-4"
            >
                <FeedbackFilters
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


export default Feedback