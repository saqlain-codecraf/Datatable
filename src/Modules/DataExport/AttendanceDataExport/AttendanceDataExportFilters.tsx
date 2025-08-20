import { FormProvider, useForm, useWatch } from "react-hook-form";
import { useEffect, useState } from "react";
import { TextField } from "../../../Components/FormFields/Textfield";
import { SelectField } from "../../../Components/FormFields/SelectField/SelectField";
import { PrimeButton } from "../../../Components/buttons";



type FormValues = {
    from_date: string;
    to_date: string;
    checklists: string[]
}




export const AttendanceDataExportFilters: React.FC<{
    onSearch: (data: FormValues) => void; // Optional callback for search action
}> = (props) => {

    const [isSearchDisabled, setIsSearchDisabled] = useState(true);

    const methods = useForm<FormValues>({
        defaultValues: {
            from_date: undefined,
            to_date: undefined,
            checklists: undefined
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
                        name="from-date"
                        label="From Date:"
                        type="date"
                    />
                </div>


                <div
                    className="col-span-2"
                >
                    <TextField
                        name="to_date"
                        label="To Date:"
                        type="date"
                    />
                </div>


                <div
                    className="col-span-2"
                >
                    <SelectField
                        name="checklists"
                        label="Checklists:"
                        mode="multiple"
                        options={[
                            {
                                label: 'checklist 1',
                                value: 'checklist-1'
                            },
                            {
                                label: 'checklist 2',
                                value: 'checklist-2'
                            },
                            {
                                label: 'checklist 3',
                                value: 'checklist-3'
                            },
                            {
                                label: 'checklist 4',
                                value: 'checklist-4'
                            },
                           
                        ]}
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