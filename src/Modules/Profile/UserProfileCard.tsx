import { Heading } from "../../Components/Heading"
import { Typography } from "../../Components/Typography"



const FieldDetails: React.FC<{
    label: string,
    value: string,
    className?: string
}> = (props) => {
    return (
        <div className={`flex items-start pt-[7px] ${props.className}`}>
            <Typography
                size="md"
                className="min-w-[100px]"
            >
                {props.label}
            </Typography>
            <Typography
                size="md"
                className="ml-2"
            >
               : {props.value}
            </Typography>
        </div>
    )
}

export const UserProfileCard: React.FC<{
    fullName: string,
    Email: string,
    PhoneNumber: string,
    Department: string,
    Designation: string,
    Bio: string
}> = (props) => {
    return (
        <div
            className="w-full h-full rounded-[12px] bg-white"
        >
            <div
                className="h-[45%] rounded-tr-[12px] rounded-tl-[12px]  border-[var(--gray-light)]"
            >
                <div
                    className="h-[50%] bg-[var(--primary)] rounded-tr-[12px] rounded-tl-[12px] "
                >

                </div>
                <div
                    className="h-[50%]  relative border-b border-[var(--gray-light)]"
                >
                    <div className="relative h-[46%]" >
                        <div
                            className="absolute  top-[-46%] left-[50%] translate-x-[-50%] w-full h-full flex items-center justify-center"
                        >
                            <div
                                className="w-[120px] h-[120px] rounded-full bg-[var(--gray-light)] flex items-center justify-center border-2 border-white "
                            >

                            </div>
                        </div>
                    </div>
                    <Heading
                        size="sm"
                        className=" text-center pt-2"
                    >
                        {props.fullName}
                    </Heading>
                    <Typography
                        size="sm"
                        className="text-center"
                    >
                        {props.Department}
                    </Typography>
                </div>
            </div>
            <div
                className="h-[55%] pt-4 px-4 overflow-y-auto"
            >
                <Heading
                    size="xs"
                >
                    Personal Info
                </Heading>
                <div className="mt-2">
                    <FieldDetails
                        label="Full Name"
                        value={props.fullName}
                    />
                    <FieldDetails
                        label="Email"
                        value={props.Email}
                    />
                    <FieldDetails
                        label="Phone Number"
                        value={props.PhoneNumber}
                        className="mt-2"
                    />
                    <FieldDetails
                        label="Department"
                        value={props.Department}
                        className="mt-2"
                    />
                    <FieldDetails
                        label="Designation"
                        value={props.Designation}
                        className="mt-2"
                    />
                    <FieldDetails
                        label="Bio"
                        value={props.Bio}
                        className="mt-2"
                    />
                </div>
            </div>
        </div>
    )
}