import { Typography } from "./Typography"




export const HeroPageText: React.FC = () => {
    return (
        <div
            style={{
                paddingLeft: '80px'
            }}
        >
            <Typography
                style={{
                    fontWeight: '700',
                    fontSize: '60px',
                    lineHeight: '60px'
                }}
            >
                Welcome to the Health <br /> Monitoring Unit – <br />
                <span style={{
                    fontWeight: '700',
                    fontSize: '50px',
                    lineHeight: '50px'
                }} >Ensuring Accountability, Driving Improvement.</span>
            </Typography>
            <div
                style={{
                    marginTop: '24px',
                    height: '7px',
                    backgroundColor: '#D9D9D9',
                    width: '80%'
                }}
            >

            </div>
            <Typography
                style={{
                    fontWeight: '400',
                    fontSize: '16px',
                    paddingTop: '24px'
                }}
            >
                The Monitoring Unit – HEALTH is a centralized platform designed to track, evaluate, and <br /> enhance healthcare services through real-time data analysis, ensuring transparency,<br /> accountability, and continuous improvement across all levels of the health system.
            </Typography>
        </div>
    )
}