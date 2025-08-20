import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { TextField } from "../../Components/FormFields/Textfield";
import { PrimeButton, TextButton } from "../../Components/buttons";
import { Checkbox } from "../../Components/FormFields/Checkbox";
import { CiMail, CiLock } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { Heading } from "../../Components/Heading";

export const formSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Please enter valid email address!'),
    password: z.string().min(1, 'Password is required'),
    remember_my_login: z.boolean()

});

export type FormValues = z.infer<typeof formSchema>;


export const LoginForm = () => {


    const methods = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: '',
            password: '',
            remember_my_login: false
        },
    });

    const onSubmit = (data: any) => {
        console.log(data);
    };

    const navigate = useNavigate()

    return (
        <FormProvider
            {...methods}
        >

            <Heading
                className="pb-[40px]"
            >
                Sign in
            </Heading>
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

                <TextField
                    name="password"
                    placeholder="Password"
                    type="password"
                    style={{ marginBottom: '12px' }}
                    prefix={
                        <CiLock
                            size={18}
                        />
                    }
                    suffix={
                        <TextButton
                            onClick={() => {
                                navigate('/forgot-password')
                            }}
                        >
                            Forgot password?
                        </TextButton>
                    }
                    marginBottom
                />

                <div
                    className="flex items-center justify-between"
                >
                    <Checkbox
                        label="Remember my login"
                        name="remember_my_login"
                    />
                    <TextButton

                    >
                        Change Password
                    </TextButton>
                </div>

                <PrimeButton
                    type="primary"
                    htmlType="submit"
                    style={{
                        marginTop: '30px'
                    }}
                >
                    Login
                </PrimeButton>
            </form>
        </FormProvider>
    )
}