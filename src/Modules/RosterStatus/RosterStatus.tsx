import { Heading } from "../../Components/Heading";
import { StatCard } from "../../Components/StatCard/StatCard";
import { RosterStatusFilters } from "./RosterStatusFilters";
import { GrResources } from "react-icons/gr";
import { MdDoNotDisturb } from "react-icons/md";
import { ImUserCheck } from "react-icons/im";
import { IoCheckmarkDoneOutline } from "react-icons/io5";
import { AiOutlineIssuesClose } from "react-icons/ai";
import React from "react";
import type { ColumnType } from "../../Components/Table/DataTable";
import { Progress } from "antd";
import { ValueBox } from "../../Components/ValueBox";
import { useNavigate } from "react-router-dom";

const DataTable = React.lazy(() => import("../../Components/Table/DataTable"));

const statCardsData = [
  {
    title: "Total Facilities",
    value: '10%',
    icon: <GrResources />,
    color: "#00B8F2",
    path:null
  },
  {
    title: "Unassigned Facilities",
    value: '5%',
    icon: <MdDoNotDisturb />,
    color: "#7F27FF",
    path:'unassigned-facilities'
  },
  {
    title: "Assigned Rosters",
    value: '10%',
    icon: <ImUserCheck />,
    color: "#174BFA",
    path:'assigned-rosters'
  },
  {
    title: "Timely Submitted Rosters",
    value: '70%',
    icon: <IoCheckmarkDoneOutline />,
    color: "#45B369",
    path:'ontime-submitted-rosters'
  },
  {
    title: "Late Submitted Rosters",
    value: '5%',
    icon: <AiOutlineIssuesClose />,
    color: "#E30A0A",
    path:'late-submitted-rosters'
  },
];


const data = [
  {
    id:'1',
    district:'Gujrat',
    total_facilities:'20',
    unassigned_facilities:'40',
    assigned_rosters:'50',
    timely_submitted_rosters:'50',
    late_submitted_rosters:'20',
    percentage:70
  },
  {
    id:'2',
    district:'Jhehlum',
    total_facilities:'10',
    unassigned_facilities:'20',
    assigned_rosters:'40',
    timely_submitted_rosters:'50',
    late_submitted_rosters:'20',
    percentage:40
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
    title: "Total Facilities",
    dataIndex: 'total_facilities',
    key: "total_facilities",
    render:(v:string) => <ValueBox value={v} variant="success"  />
  },
  {
    title: "Unassigned Facilities",
    dataIndex: 'unassigned_facilities',
    key: "unassigned_facilities",
    render:(v:string) => <ValueBox value={v} variant="danger"  />
  },
  {
    title: "Assigned Rosters",
    dataIndex: 'assigned_rosters',
    key: "assigned_rosters",
    render:(v:string) => <ValueBox value={v} variant="success"  />
  },
  {
    title: "Timely Submitted Rosters",
    dataIndex: 'timely_submitted_rosters',
    key: "timely_submitted_rosters",
    render:(v:string) => <ValueBox value={v} variant="success"  />
  },
  {
    title: "Late Submitted Rosters",
    dataIndex: 'late_submitted_rosters',
    key: "late_submitted_rosters",
    render:(v:string) => <ValueBox value={v} variant="danger"  />
  },
  {
    title: "Percentage",
    dataIndex:'percentage',
    key: "percentage",
    render: (v: number) => {
      return(
        <Progress 
          percent={v}
          style={{
            width:'200px',
            
          }}
          strokeColor={'var(--primary)'}
        />
      )
    },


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


const RosterStatus = () => {

  const navigate = useNavigate()

  return (
    <div className="w-full" >
      <Heading size="sm" >Roster Status</Heading>

      <div
        className="w-full mt-4"
      >
        <RosterStatusFilters
          onSearch={(data) => console.log("Search filters:", data)}
        />
      </div>

      {/* State cards */}
      <div
        className="mt-4 grid grid-cols-10  gap-4"
      >
        {statCardsData.map((card, index) => (
          <StatCard
            key={index}
            title={card.title}
            value={card.value}
            icon={card.icon}
            color={card.color}
            className={`col-span-2`}
            onClick={card.path ? () => {
              navigate(`/${card.path}`)
            } : undefined}
          />
        ))}
      </div>

      <div
        className="w-full mt-4"
      >
        <DataTable
          data={data}
          columns={columns}
        />
      </div>

    </div>
  );
}

export default RosterStatus;