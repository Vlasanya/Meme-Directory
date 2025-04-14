"use client";

import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import AppNavbar from "../../components/Navbar";
import Cookies from "js-cookie";
import { Meme, initialMemes } from "../../data/memes";
import { Image, Card, Button } from "@heroui/react";

const MemeDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  const [meme, setMeme] = useState<Meme | null>(null);

  useEffect(() => {
    if (!id) return;

    const saved = Cookies.get("memes");
    const memes: Meme[] = saved ? JSON.parse(saved) : initialMemes;
    const found = memes.find((m) => m.id === Number(id));
    setMeme(found || null);
  }, [id]);

  if (!meme) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <AppNavbar />
        <p>Loading meme details...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AppNavbar />
      <div className="max-w-xl mx-auto px-4 py-10">
        <Card className="bg-white rounded-xl shadow-md overflow-hidden">
          <Image
            src={meme.imageUrl}
            alt={meme.name}
            className="w-full h-64 object-cover"
          />
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {meme.name}
            </h1>
            <p className="text-lg text-gray-600 mb-2">
              <strong>Likes:</strong> {meme.likes}
            </p>
            <p className="text-sm text-gray-500 mb-4">ID: {meme.id}</p>
            <Button
              onPress={() => router.push("/list")}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
            >
              ← Back to List
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MemeDetailPage;
