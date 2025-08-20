import type { CSSProperties } from "react"
import '../index.css'



export const Heading: React.FC<{
    style?: CSSProperties,
    children: any,
    className?:string,
    size?: 'xs' | 'sm' | 'md' | 'lg'
}> = (props) => {
    return (
        <p
            style={{...props.style}}
            className={` heading-${props.size ?? 'md'} ${props.className}`}
        >
            {props.children}
        </p>
    )
}