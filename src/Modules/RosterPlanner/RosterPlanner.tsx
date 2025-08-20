import { Heading } from "../../Components/Heading";
import { RosterPlannerCard } from "./RosterPlannerCard";
import { RosterPlannerFilters } from "./RosterPlannerFilters";




const RosterPlanner: React.FC = () => {
    return (
        <div className="w-full h">
            <Heading
                size="sm"
            >
                Roster Planner
            </Heading>

            <div
                className="w-full mt-4"
            >
                <RosterPlannerFilters
                    onSearch={(data) => console.log("Search filters:", data)}
                />
            </div>

            <div
                className="grid grid-cols-10 gap-4 mt-4"
            >
                {/* <RosterPlannerCards /> */}
                <div
                    className="col-span-3"
                >
                    <RosterPlannerCard
                        title="DHQ South Waziristan(DHQ-SP) *"
                        address="South Waziristan"
                        uc="UC-1"
                        shift="Day"
                        department="Emergency"
                        visitedOn="2023-10-01"
                        date_of_visit="2023-10-02"
                    />
                </div>
            </div>
        </div>
    );
}



export default RosterPlanner;