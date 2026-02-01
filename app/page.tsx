export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-pink-500 to-red-500">
      <div className="text-center">
        <h1 className="text-6xl md:text-8xl font-bold text-white drop-shadow-2xl animate-pulse">
          Hello World
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mt-6 font-light">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </main>
  )
}