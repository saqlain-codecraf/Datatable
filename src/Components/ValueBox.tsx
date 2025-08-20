import React from 'react';
import clsx from 'clsx';

type ValueBoxProps = {
  value: string | number;
  variant: 'success' | 'danger';
  className?: string;
};

export const ValueBox: React.FC<ValueBoxProps> = ({ value, variant = 'success', className }) => {
  const borderColor = {
    success: 'border-[var(--primary)] text-[var(--primary)]',
    danger: 'border-red-500 text-red-700',
  };

  return (
    <div
      className={clsx(
        'px-4 py-[4px] w-auto inline-block rounded-[4px] border text-sm font-medium',
        borderColor[variant],
        className
      )}
    >
      {value}
    </div>
  );
};

