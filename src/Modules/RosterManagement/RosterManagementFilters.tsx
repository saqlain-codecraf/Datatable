import { FormProvider, useForm, useWatch } from "react-hook-form";
import { SelectField } from "../../Components/FormFields/SelectField/SelectField";
import { selectDistrictOptions, selectMonthOptions, selectRegionOptions, selectYearOptions } from "../../Helper";
import { PrimeButton } from "../../Components/buttons";
import { useEffect,  useState } from "react";



type FormValues = {
    year: number | string; // Use number for year, but allow string for empty state
    month: string;
    district: string;
    region: string;
}




export const RosterManagementFilters: React.FC<{
    onSearch: (data: FormValues) => void; // Optional callback for search action
}> = (props) => {

    const [isSearchDisabled, setIsSearchDisabled] = useState(true);

    const methods = useForm<FormValues>({
        defaultValues: {
            year: undefined,
            month: undefined,
            district: undefined,
            region: undefined
        },
    });


    const onSearch = (data: FormValues) => {
        setIsSearchDisabled(true);
        props.onSearch(data);
    };


    const values = useWatch({ control: methods.control });


    useEffect(() => {
        // disable the search button if all fields are empty
        if (JSON.stringify(values) !== JSON.stringify({
            year: undefined,
            month: undefined,
            district: undefined,
            region: undefined
        })) {
            setIsSearchDisabled(false);
        }
    }, [values]);

    return (
        <FormProvider {...methods}>
            <div
                className="grid grid-cols-10 gap-4 mb-4 w-full"
            >
                <div
                    className="col-span-2"
                >
                    <SelectField
                        name="year"
                        label="Select:Year"
                        options={selectYearOptions(2020, 2030)}
                        placeholder="Select Year:"
                    />
                </div>

                <div
                    className="col-span-2"
                >
                    <SelectField
                        name="month"
                        label="Month:"
                        options={selectMonthOptions()}
                        placeholder="Select Month:"
                    />
                </div>

                <div
                    className="col-span-2"
                >
                    <SelectField
                        name="district"
                        label="District:"
                        options={selectDistrictOptions()}
                        placeholder="Select District:"
                    />
                </div>

                <div
                    className="col-span-2"
                >
                    <SelectField
                        name="region"
                        label="Region:"
                        options={selectRegionOptions()}
                        placeholder="Select Region:"
                    />
                </div>

                <div
                    className="col-span-2 flex items-end justify-start"
                >
                    <PrimeButton
                        htmlType="submit"
                        type="primary"
                        style={{ height: '28px', borderRadius: '4px', marginBottom: '4px', width: '123px' }}
                        onClick={methods.handleSubmit(onSearch)}
                        disabled={isSearchDisabled}
                    >
                        Search
                    </PrimeButton>
                </div>
            </div>
        </FormProvider>
    )
}