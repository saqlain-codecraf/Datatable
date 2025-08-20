import { Select } from 'antd';
import { Controller, useFormContext } from 'react-hook-form';
import './SelectField.style.css'

type OptionType = {
  label: string;
  value: string | number;
};

type Props = {
  name: string;
  label?: string;
  options: OptionType[];
  placeholder?: string;
  mode?: 'multiple' | 'tags'; // optional for multi-select
  allowClear?: boolean;
  disabled?: boolean;
};

export const SelectField = ({
  name,
  label,
  options,
  placeholder = 'Select an option',
  mode,
  allowClear = true,
  disabled = false,
}: Props) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message as string | undefined;

  return (
    <div className="">
      {label && <label className="block pb-2 text-[12px] font-[600]">{label}</label>}

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            {...field}
            options={options}
            placeholder={placeholder}
            mode={mode}
            allowClear={allowClear}
            disabled={disabled}
            onChange={(value) => field.onChange(value)}
            onBlur={field.onBlur}
            value={field.value ?? (mode ? [] : undefined)}
            className={`${error ? 'border-red-500' : ''} w-full`}
            showSearch
          />
        )}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};
