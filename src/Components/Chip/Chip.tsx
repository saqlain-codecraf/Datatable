import React from 'react';
import { Tag, type TagProps, theme } from 'antd';

type AppTagProps = TagProps;

export const Chip: React.FC<AppTagProps> = ({ children, color, style, ...rest }) => {
    const { token } = theme.useToken();

    const isMapped = color === 'success';

    const customStyle = isMapped
        ? {
            backgroundColor: `${token.colorPrimary}1A`, // 10% transparent
            color: token.colorPrimary,
            borderColor: `${token.colorPrimary}66`, // optional border tweak
            ...style,
        }
        : style;

    return (
        <Tag style={{borderRadius:'16px',padding:'0px 14px',...customStyle}}  {...rest}
            
        >
            {children}
        </Tag>
    );
};

