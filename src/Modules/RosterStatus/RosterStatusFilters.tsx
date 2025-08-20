import { FormProvider, useForm, useWatch } from "react-hook-form";
import { SelectField } from "../../Components/FormFields/SelectField/SelectField";
import { selectDistrictOptions, selectRegionOptions, } from "../../Helper";
import { PrimeButton } from "../../Components/buttons";
import { useEffect, useState } from "react";
import { TextField } from "../../Components/FormFields/Textfield";



type FormValues = {
    start_date: string;
    end_date: string;
    district: string;
    region: string;
}




export const RosterStatusFilters: React.FC<{
    onSearch: (data: FormValues) => void; // Optional callback for search action
}> = (props) => {

    const [isSearchDisabled, setIsSearchDisabled] = useState(true);

    const methods = useForm<FormValues>({
        defaultValues: {
            start_date: undefined,
            end_date: undefined,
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
            data_collector: undefined,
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
                    <TextField
                        name="start_date"
                        label="Start Date:"
                        type="date"
                    />
                </div>


                <div
                    className="col-span-2"
                >
                    <TextField
                        name="end_date"
                        label="End Date:"
                        type="date"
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
                        style={{ height: '28px', borderRadius: '4px', marginBottom: '1px', width: '123px' }}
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