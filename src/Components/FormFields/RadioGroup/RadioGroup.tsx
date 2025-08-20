// src/components/form/FormRadioGroup.tsx
import { Radio, Space } from 'antd';
import { useFormContext, Controller } from 'react-hook-form';

export type RadioOption = {
  label: string;
  value: string | number;
  disabled?: boolean;
};


type FormRadioGroupProps = {
  name: string;
  options: RadioOption[];
  label?: string;
  layout?: 'horizontal' | 'vertical';
  disabled?: boolean;
};

export const AppRadioGroup = ({
  name,
  options,
  label,
  layout = 'horizontal',
  disabled,
}: FormRadioGroupProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message as string | undefined;

  return (
    <div style={{ marginBottom: 16 }}>
      {label && <label style={{ display: 'block', marginBottom: 6 }}>{label}</label>}

      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <Radio.Group {...field} disabled={disabled}>
            <Space direction={layout === 'vertical' ? 'vertical' : 'horizontal'}>
              {options.map((option) => (
                <Radio
                  key={option.value}
                  value={option.value}
                  disabled={option.disabled}
                >
                  {option.label}
                </Radio>
              ))}
            </Space>
          </Radio.Group>
        )}
      />

      {error && (
        <div style={{ color: 'red', fontSize: '0.75rem', marginTop: 4 }}>
          {error}
        </div>
      )}
    </div>
  );
};
