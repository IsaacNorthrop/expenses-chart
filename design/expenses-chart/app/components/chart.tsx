import data from '@/data.json'


export default function Chart() {
  return (
    <div className="grid w-full grid-cols-7 items-end gap-4 bg-white rounded-lg text-[#382314] p-6">
        <div className="flex min-w-0 flex-col items-center">
            <div 
                className={`h-[var(--height)] w-full rounded-md ${new Date().getDay() == 1 ? "bg-[#87BFC5]" : "bg-[#EC775F]"}`}
                style={{
                    '--height':`${data[0].amount*3}px`
                }} />
            <p className="text-xs pt-2">mon</p>
        </div>
        <div className="flex min-w-0 flex-col items-center">
            <div 
                className={`h-[var(--height)] w-full rounded-md ${new Date().getDay() == 2 ? "bg-[#87BFC5]" : "bg-[#EC775F]"}`}
                style={{
                    '--height':`${data[1].amount*3}px`
                }} />
            <p className="text-xs pt-2">tues</p>
        </div>
        <div className="flex min-w-0 flex-col items-center">
            <div 
                className={`h-[var(--height)] w-full rounded-md ${new Date().getDay() == 3 ? "bg-[#87BFC5]" : "bg-[#EC775F]"}`}
                style={{
                    '--height':`${data[2].amount*3}px`
                }} />
            <p className="text-xs pt-2">wed</p>
        </div>
        <div className="flex min-w-0 flex-col items-center">
            <div 
                className={`h-[var(--height)] w-full rounded-md ${new Date().getDay() == 4 ? "bg-[#87BFC5]" : "bg-[#EC775F]"}`}
                style={{
                    '--height':`${data[3].amount*3}px`
                }} />
            <p className="text-xs pt-2">thurs</p>
        </div>
        <div className="flex min-w-0 flex-col items-center">
            <div 
                className={`h-[var(--height)] w-full rounded-md ${new Date().getDay() == 5 ? "bg-[#87BFC5]" : "bg-[#EC775F]"}`}
                style={{
                    '--height':`${data[4].amount*3}px`
                }} />
            <p className="text-xs pt-2">fri</p>
        </div>
        <div className="flex min-w-0 flex-col items-center">
            <div 
                className={`h-[var(--height)] w-full rounded-md ${new Date().getDay() == 6 ? "bg-[#87BFC5]" : "bg-[#EC775F]"}`}
                style={{
                    '--height':`${data[5].amount*3}px`
                }} />
            <p className="text-xs pt-2">sat</p>
        </div>
        <div className="flex min-w-0 flex-col items-center">
            <div 
                className={`h-[var(--height)] w-full rounded-md ${new Date().getDay() == 0 ? "bg-[#87BFC5]" : "bg-[#EC775F]"}`}
                style={{
                    '--height':`${data[6].amount*3}px`
                }} />
            <p className="text-xs pt-2">sun</p>
        </div>
    </div>
  );
}
