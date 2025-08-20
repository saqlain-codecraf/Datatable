import React, { type ReactNode } from 'react';
import Feedback from '../Modules/Feedback/Feedback';
import AttendanceDataExport from '../Modules/DataExport/AttendanceDataExport/AttendanceDataExport';



const Profile = React.lazy(() => import('../Modules/Profile/Profile'));
const RosterManagement = React.lazy(() => import('../Modules/RosterManagement/RosterManagement'));
const RosterPlanner = React.lazy(() => import('../Modules/RosterPlanner/RosterPlanner'));
const RosterStatus = React.lazy(() => import('../Modules/RosterStatus/RosterStatus'));
const UnassignedFacilities = React.lazy(() => import('../Modules/RosterStatus/UnassignedFacilities'));
const AssignedRosters = React.lazy(() => import('../Modules/RosterStatus/AssignedRosters'));
const OnTimeSubmittedRosters = React.lazy(() => import('../Modules/RosterStatus/OnTimeSubmittedRosters'));
const LateSubmittedRosters = React.lazy(() => import('../Modules/RosterStatus/LateSubmittedRosters'));
const FacilitiesManagement = React.lazy(() => import('../Modules/FacilitiesMangement/FacilitiesManagement'))

export type RouteType = {
    path: string,
    component: ReactNode
}



export const routes:RouteType[] = [
    {
        path: 'dashboard',
        component: <div>Dashboard</div>
    },
    {
        path: 'profile',
        component: <Profile />
    },
    {
        path: 'roster-management',
        component: <RosterManagement />
    },
    {
        path: 'roster-planner',
        component: <RosterPlanner />
    },
    {
        path: 'roster-status',
        component: <RosterStatus />,
    },
    {
        path: 'unassigned-facilities',
        component: <UnassignedFacilities />,
    },
    {
        path: 'assigned-rosters',
        component: <AssignedRosters />,
    },
    {
        path: 'ontime-submitted-rosters',
        component: <OnTimeSubmittedRosters />,
    },
    {
        path: 'late-submitted-rosters',
        component: <LateSubmittedRosters />,
    },
    {
        path: 'feedback',
        component: <Feedback />,
    },
    // Data Export Routes
    {
        path:'attendance-data-export',
        component:<AttendanceDataExport />
    },
    // Manage Listing Routes
    { 
        path:'facilities-management',
        component:<FacilitiesManagement />
    }
]