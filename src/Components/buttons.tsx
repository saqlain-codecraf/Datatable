// src/components/ui/Button.tsx
import { Button as AntdButton, type ButtonProps as AntdButtonProps } from 'antd';
import React from 'react';

// Optional: extend props if needed
export type ButtonProps = AntdButtonProps & {
  // custom props here if needed
};

export const PrimeButton: React.FC<ButtonProps> = (props) => {
  return (
    <AntdButton
      variant='solid'
      {...props}     // allow overrides like `type`, `size`, etc.
      style={{
        width:'100%',...props.style
      }}
    />
  );
};



export const TextButton: React.FC<ButtonProps> = (props) => {
  return (
    <AntdButton
      type="text" // default type
      {...props}     // allow overrides like `type`, `size`, etc.
      style={{
        color:'var(--primary)',
        padding:'0px',
        height:'auto',...props.style
      }}
    />
  );
};