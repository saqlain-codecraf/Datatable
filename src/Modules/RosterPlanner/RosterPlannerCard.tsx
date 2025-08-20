import { GoDotFill } from "react-icons/go";
import { Heading } from "../../Components/Heading";
import { Typography } from "../../Components/Typography";




export const RosterPlannerCard: React.FC<{
    title: string;
    address: string,
    uc: string;
    shift: string;
    department: string;
    visitedOn: string,
    date_of_visit: string,
}> = (props) => {
    return (
        <div className={`w-full px-6 py-4 rounded-[8px] bg-white `}>
            <Heading
                size="sm"
                className="mb-1"
            >
                {props.title}
            </Heading>
            <div
                className="flex items-center"
            >
                <GoDotFill color="green" />
                <Typography
                    className="text-[12px] font-[500] text-[#4B5563] ml-2"
                >
                    Address: {props.address}
                </Typography>

            </div>
            <div
                className="flex items-center justify-between mt-2"
            >
                <Typography
                    size="sm"
                >
                    <span className="font-[500]">UC: </span>{props.uc}
                </Typography>
                <Typography
                    size="sm"
                >
                    <span className="font-[500]">Shift: </span>{props.shift}
                </Typography>
                <Typography
                    size="sm"
                >
                    <span className="font-[500]">Department: </span>{props.department}
                </Typography>

            </div>
            <div
                className="flex items-center justify-between mt-2"
            >
                <Typography
                    size="sm"
                >
                    <span className="font-[500]">Visited On:</span> {props.visitedOn}
                </Typography>
                <Typography
                    size="sm"
                >
                    <span className="font-[500]">Date of Visit:</span> {props.date_of_visit}
                </Typography>
                <div>

                </div>
            </div>
        </div>
    );
}