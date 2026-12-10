import Balance from '@/app/components/balance'
import Chart from '@/app/components/chart'


export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F9ECE2]">
      <div className="flex w-3/8 h-3/4 flex-col gap-4">
        <Balance/>
        <Chart/>
      </div>
    </main>
  );
}
