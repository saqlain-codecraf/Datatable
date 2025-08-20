import { HeroPageText } from "../../Components/HeroPageText"
import mskGrpImg from '../../assets/msk-grp-1.png'
import logo from '../../assets/logo.png'
import { ForgotPasswordForm } from "./ForgotPasswordForm"


export const ForgotPassword: React.FC = () => {
    return (
        <div
            style={{
                display: 'flex',
                alignItems: 'start',
                height: '100dvh',
                overflow: 'hidden'
            }}
        >
            <div
                style={{
                    width: 'calc(100%-500px)',
                    height: '100dvh',
                    position: 'relative',
                }}
            >
                <img src={mskGrpImg} alt="pic" className="w-full h-full " />
                <div
                    className="login-baner-overlay"
                >
                    <HeroPageText />
                </div>
            </div>
            <div
                className="h-full flex items-center"
            >
                <div
                    style={{
                        width: '460px',
                        padding: '0px 34px'
                    }}

                >
                    <div
                        style={{
                            width: '120px',
                            margin: 'auto',
                        }}
                    >
                        <img src={logo} alt="pic" className="w-full h-full object-cover" />
                    </div>
                    <div
                        style={{
                            paddingTop: '36px',
                            width: '100%',
                        }}
                    >
                        <ForgotPasswordForm />
                    </div>
                </div>
            </div>
        </div>
    )
} 