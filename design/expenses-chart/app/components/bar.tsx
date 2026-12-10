import data from '@/data.json'

interface BarProps {
    day: string
}

export default function Bar({ day }: BarProps) {
const days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const today = new Date().getDay();
const index = days.indexOf(day);
  return (
    <div className="flex min-w-0 flex-col items-center">
        <div 
            className={`h-[var(--height)] w-full rounded-md ${today == index ? "bg-[#87BFC5]" : "bg-[#EC775F]"}`}
            style={{
                '--height':`${data[index].amount*3}px`
            }} />
        <p className="text-xs pt-2">{day}</p>
    </div>
  );
}
