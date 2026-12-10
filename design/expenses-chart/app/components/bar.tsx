import data from '@/data.json'

interface BarProps {
    day: string
}

export default function Bar({ day }: BarProps) {
const days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const today = new Date().getDay();
const index = days.indexOf(day);
  return (
    <div className="flex group min-w-0 flex-col gap-2 items-center">
        <div className="flex bg-black text-white rounded-md invisible group-hover:visible p-2">{data[index].amount}</div>
        <div 
            className={`h-[var(--height)] w-full rounded-md ${today == index ? "bg-[#87BFC5] group-hover:bg-[#ABD2D6]" : "bg-[#EC775F] group-hover:bg-[#F2A08F]"}`}
            style={{
                '--height':`${data[index].amount*3}px`
            }} />
        <p className="text-xs text-[#93867B] pt-2">{day}</p>
    </div>
  );
}
