import { Heading } from "../Heading";
import { Typography } from "../Typography";







export const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
    className?: string;
    onClick?:(e:any) => void | null,
}> = (props) => {

    const transparentColor = toTransparent(props.color, 0.1); // start with ~10% opacity
    return (
        <div className={`py-2 px-3 w-full border border-[#D1D5DB80] rounded-[6px] ${props.onClick && 'hover:cursor-pointer'} ${props.className} `}
            style={{
                background: `linear-gradient(to right, ${transparentColor}, #ffffff)`
            }}

            onClick={(e:any) => {
                if(props.onClick){
                    props.onClick(e)
                }
            }}
        >
            <div
                className="flex items-center justify-between"
            >
                <div>
                    <Typography
                        size="sm"
                        weight="600"
                    >
                        {props.title}
                    </Typography>
                    <Heading
                        size="sm"
                    >
                        {props.value}
                    </Heading>
                </div>
                <div
                    style={{
                        backgroundColor: props.color,
                        color: 'white',
                    }}
                    className="w-[30px] h-[30px] p-1 rounded-full flex items-center justify-center"
                >
                    {props.icon}
                </div>
            </div>

        </div>
    );
};





// ✅ Utility to make a color transparent (opacity 0.0–1.0)
function toTransparent(color: string, opacity: number): string {
  // Hex color like "#4f46e5"
  if (color.startsWith('#')) {
    const hex = color.replace('#', '');

    // Convert 3-digit hex to 6-digit
    const fullHex = hex.length === 3
      ? hex.split('').map((c) => c + c).join('')
      : hex;

    const r = parseInt(fullHex.slice(0, 2), 16);
    const g = parseInt(fullHex.slice(2, 4), 16);
    const b = parseInt(fullHex.slice(4, 6), 16);

    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  // Already an rgba or named color? Return as-is
  return color;
}