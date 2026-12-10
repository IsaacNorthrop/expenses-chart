export default function Chart() {
  return (
    <div className="flex flex-col bg-white rounded-lg text-[#382314] p-6">
        <p className="text-2xl font-semibold">
          Spending Last 7 Days
        </p>
        <div>
          Chart
        </div>
        <div>
          <p>
            This month
          </p>
          <div className="flex flex-row justify-between">
            <p>
              $888
            </p>
            <div className="flex flex-col">
              <p>
                +8.8%
              </p>
              <p>
                From last month
              </p>
            </div>
          </div>
        </div>
    </div>
  );
}
