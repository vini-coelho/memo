export default function Home() {
  return (
    <div className="font-sans bg-main flex flex-col items-center justify-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold tracking-tight text-light">
          Welcome to <span className="text-accent">Memo</span>.
        </h1>
      </main>
    </div>
  );
}
