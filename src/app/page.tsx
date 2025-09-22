// app/page.tsx
import Head from 'next/head';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex flex-col items-center justify-center p-4">
      <Head>
        <title>Next.js 15 & Tailwind CSS</title>
        <meta name="description" content="A modern starter template" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="flex flex-col items-center justify-center text-center space-y-8 max-w-4xl mx-auto">
        <h1 className="text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 sm:text-7xl lg:text-8xl animate-pulse">
          Welcome to Next 15!
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
          This is a modern starter template featuring Next.js 15 and styled with the power of Tailwind CSS. Get ready to build amazing web applications!
        </p>

        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <a
            href="/mmm.png"
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn Next.js
          </a>
          <a
            href="/ppp.png"
            className="px-8 py-3 border-2 border-purple-500 text-purple-400 font-semibold rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 hover:bg-purple-500 hover:text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore Tailwind CSS
          </a>
        </div>

        <div className="mt-12 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Your Company Name. All rights reserved.</p>
        </div>
      </main>
    </div>
  );
}