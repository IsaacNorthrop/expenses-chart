import data from '@/data.json'
import Bar from '@/app/components/bar'


export default function Chart() {
  return (
    <div className="grid w-full grid-cols-7 items-end gap-4 bg-white rounded-lg text-[#382314] p-6">
        <Bar day="mon"/>
        <Bar day="tue"/>
        <Bar day="wed"/>
        <Bar day="thu"/>
        <Bar day="fri"/>
        <Bar day="sat"/>
        <Bar day="sun"/>
    </div>
  );
}
