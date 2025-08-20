import type { CSSProperties } from "react"




export const Typography: React.FC<{
    style?: CSSProperties,
    children: any,
    className?:string,
    size?:'sm' | 'md' | 'lg'
    weight?:'400' | '600' | '700'
}> = (props) => {
    return (
        <p
            style={{fontWeight:`${props.weight?? '400'}` ,...props.style}}
            className={` text-${props.size ?? 'md'} ${props.className}`}
        >
            {props.children}
        </p>
    )
}