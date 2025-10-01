// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-50 p-8">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-blue-900 mb-4">
        Dive into the Ocean
      </h1>

      {/* Subtext */}
      <p className="text-lg text-blue-700 mb-6 text-center max-w-xl">
        The sea holds mysteries, beauty, and life beyond imagination.  
        Explore the depths and feel the calm of the waves.
      </p>

      {/* Picture */}
      <img
        src="/ocean.jpg"
        alt="Ocean"
        className="max-w-3xl w-full rounded-2xl shadow-lg"
      />
    </main>
  );
}
