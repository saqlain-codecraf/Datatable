import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TextField } from "../../Components/FormFields/Textfield";
import { PrimeButton, TextButton } from "../../Components/buttons";
import { Typography } from "../../Components/Typography";
import { CiMail, } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { Heading } from "../../Components/Heading";
import { AppModal } from "../../Components/Dialog";
import { useState } from "react";

export const formSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Please enter valid email address!'),

});

export type FormValues = z.infer<typeof formSchema>;


export const ForgotPasswordForm = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)

    const methods = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: '',
        },
    });

    const toggleModal = () => {
        setIsModalOpen(!isModalOpen)
    }

    const onSubmit = (data: FormValues) => {
        toggleModal()
        console.log(data)
    };

    const navigate = useNavigate()

    return (
        <FormProvider
            {...methods}

        >

            <div
                className="pb-[34px]"
            >
                <Heading
                >
                    Forgot  Password?
                </Heading>
                <Typography
                    className="pt-2"
                >
                    Enter your email address below and we’ll send you a link to reset your password.
                </Typography>
            </div>
            <form
                onSubmit={methods.handleSubmit(onSubmit)}
                style={{ width: '100%' }}
            >
                <TextField
                    name="email"
                    placeholder="Email"
                    prefix={
                        <CiMail
                            size={18}
                        />
                    }
                    marginBottom
                    
                />
                <TextButton
                    onClick={() => navigate('/')}
                >
                    Back to Main Screen
                </TextButton>

                <PrimeButton
                    type="primary"
                    htmlType="submit"
                    style={{ marginTop: '24px' }}

                >
                    Get Password
                </PrimeButton>


                <AppModal
                    isOpen={isModalOpen}
                    onClose={toggleModal}
                    style={{
                        maxWidth: '416px'
                    }}
                >
                    <Heading
                        className="text-center w-full "
                        size="sm"
                    >
                        Verify your Email
                    </Heading>
                    <Typography
                        className="text-center mt-3"
                    >
                        Thank you, check your email for instructions to reset your password
                    </Typography>
                    <PrimeButton
                        type="primary"
                        className="mt-6"
                        style={{
                            height: '40px'
                        }}
                    >
                        Skip
                    </PrimeButton>
                    <div
                        className="flex items-center justify-center mt-3"
                    >
                        <Typography>
                            Don’t receive an email?
                        </Typography>
                        <TextButton
                            style={{
                                marginLeft:'4px'
                            }}
                        >
                            Resend
                        </TextButton>
                    </div>
                </AppModal>
            </form>
        </FormProvider>
    )
}

