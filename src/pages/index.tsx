"use client";

import AppNavbar from "../components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <AppNavbar />
      <div className="container mx-auto p-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Welcome to Meme Directory
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <Link href="/table" className="block">
            <div className="bg-white rounded-xl shadow-lg p-6 transform transition duration-300 hover:scale-105">
              <h2 className="text-2xl font-semibold mb-2 text-gray-800">
                Meme Table
              </h2>
              <p className="text-gray-600">View memes in a table format.</p>
            </div>
          </Link>
          <Link href="/list" className="block">
            <div className="bg-white rounded-xl shadow-lg p-6 transform transition duration-300 hover:scale-105">
              <h2 className="text-2xl font-semibold mb-2 text-gray-800">
                Meme List
              </h2>
              <p className="text-gray-600">View memes as cards in a grid.</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
