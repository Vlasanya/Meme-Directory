"use client";

import React, { useState, useEffect } from "react";
import AppNavbar from "../components/Navbar";
import { Card, Image } from "@heroui/react";
import Link from "next/link";
import Cookies from "js-cookie";
import { Meme, initialMemes } from "../data/memes";

const ListPage: React.FC = () => {
  const [memes, setMemes] = useState<Meme[]>(() => {
    const saved = Cookies.get("memes");
    return saved ? JSON.parse(saved) : initialMemes;
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  
  useEffect(() => {
    if (mounted && !Cookies.get("memes")) {
      setMemes((prev) =>
        prev.map((meme) => ({
          ...meme,
          likes: Math.floor(Math.random() * 100),
        }))
      );
    }
  }, [mounted]);

  useEffect(() => {
    Cookies.set("memes", JSON.stringify(memes), { expires: 7 });
  }, [memes]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AppNavbar />
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Meme List
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {memes.map((meme) => (
            <Card
              key={meme.id}
              className="bg-white rounded-lg shadow overflow-hidden"
            >
              <Image
                src={meme.imageUrl}
                alt={meme.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  {meme.name}
                </h2>
                <p className="text-gray-600">Likes: {meme.likes}</p>
                <Link
                  href={`/meme/${meme.id}`}
                  className="mt-4 inline-block bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors"
                >
                  View Details
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListPage;
