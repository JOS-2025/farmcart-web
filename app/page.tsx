export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-green-50 px-6">
      <h1 className="text-4xl font-bold text-green-700 mb-4">
        FarmCart
      </h1>

      <p className="text-lg text-gray-700 text-center max-w-xl mb-6">
        FarmCart is a digital agriculture platform connecting farmers directly
        to buyers, improving access to markets and fair pricing.
      </p>

      <div className="flex gap-4">
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
          Join as Farmer
        </button>
        <button className="border border-green-600 text-green-600 px-6 py-3 rounded-lg">
          Buy Farm Produce
        </button>
      </div>
    </main>
  );
}

