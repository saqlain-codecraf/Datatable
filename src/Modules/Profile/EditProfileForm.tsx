import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { TextField } from "../../Components/FormFields/Textfield";
import { PrimeButton, } from "../../Components/buttons";
import { EditProfileShema, type EditProfileFormValues } from "../../Schemas/Profile.schemas";
import { ImageUpload } from "../../Components/FormFields/ImageInput";
import { AppRadioGroup } from "../../Components/FormFields/RadioGroup/RadioGroup";




export const EditProfileForm = () => {


    const methods = useForm<EditProfileFormValues>({
        resolver: zodResolver(EditProfileShema),
        defaultValues: {
            email: '',
            full_name: '',
            phone_number: '',
            gender: 'male',
            dob: '',
            education: '',
            profile_picture: '',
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
                <ImageUpload
                    name="profile_picture"
                    label="Profile Picture"
                />

                <div
                    className="grid grid-cols-12 gap-4 pt-2"
                >
                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="full_name"
                            placeholder="Full Name"
                            label="Full Name"
                        />
                    </div>
                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="email"
                            placeholder="Email"
                            label="Email"

                        />
                    </div>



                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="phone_number"
                            placeholder="Phone Number"
                            label="Phone Number"
                        />
                    </div>
                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="cnic"
                            placeholder="CNIC"
                            label="CNIC"

                        />
                    </div>


                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="phone_number"
                            placeholder="Phone Number"
                            label="Phone Number"
                        />
                    </div>
                    <div
                        className="col-span-6 "
                    >
                        <AppRadioGroup
                            name="gender"
                            label="Gender"
                            layout="horizontal"
                            options={[
                                { label: 'Male', value: 'male' },
                                { label: 'Female', value: 'female' },
                            ]}
                        />
                    </div>


                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="dob"
                            placeholder="DOB"
                            label="DOB"
                            type="date"
                        />
                    </div>
                    <div
                        className="col-span-6"
                    >
                        <TextField
                            name="education"
                            placeholder="Education"
                            label="Education"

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