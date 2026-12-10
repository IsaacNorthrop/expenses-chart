import Balance from '@/app/components/balance'
import Chart from '@/app/components/chart'


export default function Home() {
  return (
    <main className="mx-auto flex items-center h-screen w-screen flex-col bg-[#F9ECE2]">
        <div className="grid object-center min-inline-3/4 min-block-3/4">
            <Balance/>
            <Chart/>
        </div>
    </main>
  );
}
