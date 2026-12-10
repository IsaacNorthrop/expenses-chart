export default function Balance() {
  return (
    <div className="flex items-center bg-[#EC775F] rounded-lg text-white p-6 justify-between">
        <div className="flex flex-col gap-1">
          <p>
            My Balance
          </p>
          <h1 className="text-2xl font-semibold">
            $921.48
          </h1>
        </div>
        <svg width="72" height="48" viewBox="0 0 72 48" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><circle fill="#382314" cx="48" cy="24" r="24"/><circle stroke="#FFF" stroke-width="2" cx="24" cy="24" r="23"/></g></svg>
    </div>
  );
}
