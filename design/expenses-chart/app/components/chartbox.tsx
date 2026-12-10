import Chart from '@/app/components/chart'

export default function ChartBox() {
  return (
    <div className="flex flex-col bg-white rounded-lg text-[#382314] p-6">
        <p className="text-2xl font-semibold">
          Spending - Last 7 Days
        </p>
        <div>
          <Chart/>
        </div>
        <hr className="my-4 border-[#F9ECE2]" />
        <div>
          <p className="text-[#93867B] max-lg:text-xs">
            Total this month
          </p>
          <div className="flex flex-row justify-between pt-2 max-lg:pt-1">
            <p className="text-5xl max-lg:text-2xl font-semibold">
              $478.33
            </p>
            <div className="flex flex-col">
              <p className="font-semibold">
                +2.4%
              </p>
              <p className="text-[#93867B] max-lg:text-xs">
                from last month
              </p>
            </div>
          </div>
        </div>
    </div>
  );
}
