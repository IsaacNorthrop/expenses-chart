import Balance from '@/app/components/balance'
import ChartBox from '@/app/components/chartbox'


export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F9ECE2]">
      <div className="flex w-3/8 max-lg:w-3/4 h-3/4 flex-col gap-4">
        <Balance/>
        <ChartBox/>
      </div>
    </main>
  );
}
