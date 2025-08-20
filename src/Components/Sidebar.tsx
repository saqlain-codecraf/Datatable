import Sider from "antd/es/layout/Sider";
import { Typography } from "./Typography";
import { AppMenu, type AppMenuItem } from "./AppMenu";
import { RiHome2Line, } from "react-icons/ri";
import { CgProfile } from "react-icons/cg";
import { useNavigate } from "react-router-dom";
import { LuCalendarCheck } from "react-icons/lu";
import React from "react";
import { MdEditCalendar } from "react-icons/md";
import { TbReportSearch, TbStatusChange } from "react-icons/tb";
import { BsClipboard2Data } from "react-icons/bs";
import { GoDotFill } from "react-icons/go";



export const sidebarData: AppMenuItem[] = [
    {
        key: 'dashboard',
        label: 'Dashboard',
        icon: <RiHome2Line />,
    },
    {
        key: 'section-label',
        label: 'Other Menu',
        type: 'label',
    },
    {
        key: 'profile',
        label: 'Profile',
        icon: <CgProfile />,
    },
    {
        key: 'roster-management',
        label: 'Roster Management',
        icon: <LuCalendarCheck />,
    },
    {
        key: 'roster-planner',
        label: 'Roster Planner',
        icon: <MdEditCalendar />,
    },
    {
        key: 'roster-status',
        label: 'Roster Status',
        icon: <TbStatusChange />,
    },
    {
        key: 'feedback',
        label: 'Feedback',
        icon: <TbReportSearch />,
    },
    {
        label: 'Data Export',
        key: 'data-export',
        icon: <BsClipboard2Data />,
        children: [
            {
                key: 'attendance-data-export',
                label: 'Attendace',
                icon: <GoDotFill color="lightgray"  />
            }
        ]
    },
    {
        label: 'Mange Listing',
        key: 'manage-listing',
        icon: <BsClipboard2Data />,
        children: [
            {
                key: 'facilities-management',
                label: 'Facilities Management',
                icon: <GoDotFill color="lightgray" />
            }
        ]
    }
];


const siderStyle: React.CSSProperties = {
    overflow: 'auto',
    height: '100vh',
    position: 'sticky',
    insetInlineStart: 0,
    top: 0,
    bottom: 0,
    scrollbarWidth: 'thin',
    // scrollbarGutter: 'stable',
};





export const Sidebar: React.FC<{
    collapsed?: boolean;
}> = (props) => {

    const navigate = useNavigate();

    return (
        <Sider
            theme='light'
            trigger={null}
            collapsible
            collapsed={props.collapsed}
            style={siderStyle}
            width={220}
        >

            {/* <div className="demo-logo-vertical" /> */}
            <div
                className='h-[62px] border-b border-[var(--gray-light)]  border-r flex items-center justify-center'
                style={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 1,
                }}

            >
                <Typography
                    size='md'
                    weight='600'
                >
                    {props.collapsed ? 'IMU' : 'Independent Monitoring Unit'}
                </Typography>
            </div>
            <AppMenu
                items={sidebarData}
                defaultSelectedKey="dashboard"
                onSelect={(key) => {
                    navigate('/' + key);
                }}
            />
        </Sider>
    )
}