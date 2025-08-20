import { Controller, useFormContext } from 'react-hook-form';
import checkboxIcon from '../../assets/check.png'


type Props = {
  name: string;
  label?: string;
};

export const Checkbox = ({ name, label }: Props) => {
  const { control } = useFormContext(); // 👈 grabs control from context

  return (
    <div className="flex items-center cursor-pointer ">
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div
            onClick={() => field.onChange(!field.value)}
            className={`w-5 h-5  rounded  flex items-center justify-center transition ${field.value ? 'bg-[var(--primary)]' : 'bg-white border-gray-400 border'
              }`}
          >
            {field.value && <div className=" " >
                  <img src={checkboxIcon} alt="pic" className='' />
              </div>}
          </div>
        )}
      />
      {label && <span className='pl-2 text-[12px]' >{label}</span>}
    </div>
  );
};
