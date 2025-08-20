import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField } from "../../Components/FormFields/Textfield";
import { PrimeButton, } from "../../Components/buttons";
import { ChangePasswordSchema, type ChangePasswordFormValues } from "../../Schemas/Profile.schemas";




export const ChangePasswordForm = () => {


    const methods = useForm<ChangePasswordFormValues>({
        resolver: zodResolver(ChangePasswordSchema),
        defaultValues: {
            current_password: '',
            new_password: '',
            confirm_password: '',
        },
    });

    const onSubmit = (data: any) => {
        console.log(data);
    };





    return (
        <FormProvider
            {...methods}
        >


            <form
                onSubmit={methods.handleSubmit(onSubmit)}
                style={{ width: '100%' }}
            >

                <div
                    className="grid grid-cols-12 gap-4 pt-2"
                >
                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="current_password"
                            placeholder="Current Password"
                            label="Current Password"
                            type="password"
                        />
                    </div>
                    <div
                        className="col-span-6"
                    >

                    </div>



                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="new_password"
                            placeholder="New Password"
                            label="New Password"
                            type="password"
                        />
                    </div>
                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="confirm_password"
                            placeholder="Confirm Password"
                            label="Confirm Password"
                            type="password"
                        />
                    </div>

                </div>

                <div
                    className="flex items-center justify-end pt-8"
                >
                    <PrimeButton
                        variant="outlined"
                        danger
                        style={{
                            width: '120px',
                            height: '40px',
                            borderRadius: '8px',
                            marginRight: '8px',
                        }}
                    >
                        Cancel
                    </PrimeButton>
                    <PrimeButton
                        htmlType="submit"
                        style={{
                            width: '120px',
                            height: '40px',
                            borderRadius: '8px',
                        }}
                        type="primary"

                    >
                        Save
                    </PrimeButton>
                </div>
            </form>
        </FormProvider>
    )
}