import { useState } from "react";
import { Heading } from "../../Components/Heading"
import { UserProfileCard } from "./UserProfileCard"
import { AppTabs, type AppTabItem } from "../../Components/Tabs/Tabs";
import { EditProfileForm } from "./EditProfileForm";
import { ChangePasswordForm } from "./ChangePassword";


const userData = {
    fullName: "Simple",
    Email: "simple@gmail.com",
    PhoneNumber: "+92 301 9898887",
    Department: 'Admin',
    Designation: "Admin:Head",
    Bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
}

const tabItems: AppTabItem[] = [
    {
        key: 'edit-profile',
        label: 'Edit Profile',
        content: <div
            className="h-[65dvh] overflow-auto pb-4 px-1"
        >
            <EditProfileForm />
        </div>,
    },
    {
        key: 'change-password',
        label: 'Change Password',
        content: <div
            className="h-[65dvh] overflow-auto pb-4 px-1"
        >
            <ChangePasswordForm />
        </div>,
    },

];

const Profile = () => {
    const [activeTab, setActiveTab] = useState('edit-profile');



    return (
        <div className="h-full" >
            <Heading
                size="sm"
            >
                View Profile
            </Heading>

            <div
                className="grid grid-cols-12 gap-3 h-[calc(100%-30px)] pt-4"
            >
                {/* Left Side */}
                <div
                    className="col-span-4 h-full "
                >
                    <UserProfileCard
                        {...userData}
                    />
                </div>

                {/* Right Side */}
                <div className="col-span-8 h-full rounded-[12px] bg-white p-4">
                    <AppTabs
                        tabs={tabItems}
                        activeKey={activeTab}
                        onChange={(key) => setActiveTab(key)}
                    />
                </div>

            </div>

        </div>
    )
}


export default Profile;