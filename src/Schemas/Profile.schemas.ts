import z from "zod";

// Schema for Change Password Form
export const ChangePasswordSchema = z.object({
    current_password: z.string().min(6, 'Current Password is required'),
    new_password: z.string().min(6, 'New Password is required'),
    confirm_password: z.string().min(6, 'Confirm Password is required'),
}).refine((data) => data.new_password === data.confirm_password, {
    message: 'Passwords must match',
    path: ['confirm_password'],
});

export type ChangePasswordFormValues = z.infer<typeof ChangePasswordSchema>;






// Schema for Edit Profile Form
export const EditProfileShema = z.object({
    profile_picture: z.string().optional(),
    full_name: z.string().min(1, 'Full Name is required'),
    email: z.string().min(1, 'Email is required').email('Please enter a valid email address!'),
    phone_number: z.string().optional(),
    gender: z.enum(['male', 'female', 'other'], {
        errorMap: () => ({ message: 'Gender is required' }),
    }),
    dob: z.string().min(1, 'Date of Birth is required'),
    education: z.string().optional(),
    cnic: z.string().optional(),

});

export type EditProfileFormValues = z.infer<typeof EditProfileShema>;