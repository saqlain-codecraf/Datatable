import { useFormContext } from 'react-hook-form';
import { Input, type InputProps } from 'antd'



export const TextField: React.FC<{
    name: string;
    label?: string;
    marginBottom?: boolean;
} & InputProps> = (props) => {

    const {
        getValues,
        setValue,
        trigger,
        formState: { errors },
    } = useFormContext();

    const error = errors[props.name]?.message as string | undefined;

    return (
        <div style={{
            marginBottom: props.marginBottom ? '12px' : '0px',
        }}>
            {props.label && <label className='block pb-2 text-[12px] font-[600]' >{props.label}</label>}
            <Input
                {...props}
                name={props.name}
                value={getValues(props.name)}
                onChange={(e) => {
                    setValue(props.name, e.target.value);
                    // optionally validate on change:
                    if (props?.onChange) props.onChange(e); // preserve original onChange
                    trigger(props.name);
                }}
                
                
            />
            {error && <p style={{ color: 'red', fontSize: '12px', paddingLeft: '4px', paddingTop: '4px' }}>{(error) || ''}</p>}

        </div>
    )
};


