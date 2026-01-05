export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold text-green-700 mb-4">
        FarmCart
      </h1>

      <p className="text-lg text-gray-700 max-w-2xl mb-8">
        FarmCart is a digital agriculture platform connecting farmers directly
        to buyers, helping farmers get fair prices and buyers access fresh,
        traceable produce.
      </p>

      <div className="flex gap-4">
        <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
          Join as a Farmer
        </button>

        <button className="border border-green-600 text-green-600 px-6 py-3 rounded-lg hover:bg-green-50">
          Buy Farm Produce
        </button>
      </div>

      <section className="mt-16 max-w-4xl">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Why FarmCart?
        </h2>

        <div className="grid md:grid-cols-3 gap-6 text-left">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold text-green-700 mb-2">
              Direct Market Access
            </h3>
            <p className="text-gray-600">
              Farmers sell directly to buyers without middlemen, increasing
              profits and transparency.
            </p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold text-green-700 mb-2">
              Fair Pricing
            </h3>
            <p className="text-gray-600">
              Transparent pricing ensures farmers earn fairly while buyers pay
              competitive rates.
            </p>
          </div>

          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold text-green-700 mb-2">
              Digital Agriculture
            </h3>
            <p className="text-gray-600">
              Manage listings, orders, and payments digitally from web or
              mobile.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
