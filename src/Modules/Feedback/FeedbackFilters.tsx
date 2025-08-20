import { FormProvider, useForm, useWatch } from "react-hook-form";
import { SelectField } from "../../Components/FormFields/SelectField/SelectField";
import {  selectYearOptions, } from "../../Helper";
import { PrimeButton } from "../../Components/buttons";
import { useEffect, useState } from "react";



type FormValues = {
    year:string
}




export const FeedbackFilters: React.FC<{
    onSearch: (data: FormValues) => void; // Optional callback for search action
}> = (props) => {

    const [isSearchDisabled, setIsSearchDisabled] = useState(true);

    const methods = useForm<FormValues>({
        defaultValues: {
            year:undefined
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
                    <SelectField
                        name="year"
                        label="Select Year:"
                        options={selectYearOptions(2000,2025)}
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