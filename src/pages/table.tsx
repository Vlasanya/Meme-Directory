"use client";

import React, { useState, useEffect } from "react";
import AppNavbar from "../components/Navbar";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Modal,
  Input,
} from "@heroui/react";
import Cookies from "js-cookie";
import { isValidUrl } from "../utils/validators";
import { Meme, initialMemes } from "../data/memes";

const TablePage: React.FC = () => {
  const [memes, setMemes] = useState<Meme[]>(() => {
    const saved = Cookies.get("memes");
    return saved ? JSON.parse(saved) : initialMemes;
  });
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const handleEditClick = (meme: Meme) => {
    setSelectedMeme(meme);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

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
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AppNavbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1
          id="table-heading"
          className="text-4xl font-extrabold text-center text-gray-800 mb-8"
        >
          Meme Table
        </h1>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <Table aria-labelledby="table-heading" className="w-full">
            <TableHeader>
              <TableColumn className="px-4 py-2">ID</TableColumn>
              <TableColumn className="px-4 py-2">Name</TableColumn>
              <TableColumn className="px-4 py-2">Likes</TableColumn>
              <TableColumn className="px-4 py-2">Actions</TableColumn>
            </TableHeader>
            <TableBody>
              {memes.map((meme) => (
                <TableRow key={meme.id} className="hover:bg-gray-50">
                  <TableCell className="px-4 py-2 border-b border-gray-200">
                    {meme.id}
                  </TableCell>
                  <TableCell className="px-4 py-2 border-b border-gray-200 font-medium">
                    {meme.name}
                  </TableCell>
                  <TableCell className="px-4 py-2 border-b border-gray-200">
                    {meme.likes}
                  </TableCell>
                  <TableCell className="px-4 py-2 border-b border-gray-200">
                    <Button
                      onPress={() => handleEditClick(meme)}
                      className="bg-blue-500 text-white px-3 py-1 rounded transition-colors duration-200 hover:bg-blue-600"
                    >
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {isModalOpen && selectedMeme && (
        <Modal onClose={closeModal} isOpen={isModalOpen}>
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full mx-4">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">
                Edit Meme
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-700">
                    ID (read-only)
                  </label>
                  <Input
                    value={selectedMeme.id.toString()}
                    readOnly
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-700">
                    Name
                  </label>
                  <Input
                    value={selectedMeme.name}
                    onChange={(e) =>
                      setSelectedMeme({ ...selectedMeme, name: e.target.value })
                    }
                    isInvalid={
                      selectedMeme.name.length < 3 ||
                      selectedMeme.name.length > 100
                    }
                    errorMessage="Name must be between 3 and 100 characters"
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-700">
                    Image URL
                  </label>
                  <Input
                    value={selectedMeme.imageUrl}
                    onChange={(e) =>
                      setSelectedMeme({
                        ...selectedMeme,
                        imageUrl: e.target.value,
                      })
                    }
                    isInvalid={!isValidUrl(selectedMeme.imageUrl)}
                    errorMessage="Invalid URL (must end with .jpg)"
                    className="mt-1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-700">
                    Likes
                  </label>
                  <Input
                    type="number"
                    value={selectedMeme.likes.toString()}
                    min={0}
                    max={99}
                    onChange={(e) =>
                      setSelectedMeme({
                        ...selectedMeme,
                        likes: Math.max(
                          0,
                          Math.min(99, Number(e.target.value))
                        ),
                      })
                    }
                    className="mt-1"
                  />
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button
                    variant="light"
                    onPress={closeModal}
                    className="px-4 py-2 rounded"
                  >
                    Cancel
                  </Button>
                  <Button
                    color="primary"
                    onPress={() => {
                      if (
                        selectedMeme.name.length >= 3 &&
                        selectedMeme.name.length <= 100 &&
                        isValidUrl(selectedMeme.imageUrl)
                      ) {
                        const updatedMemes = memes.map((meme) =>
                          meme.id === selectedMeme.id ? selectedMeme : meme
                        );
                        setMemes(updatedMemes);
                        setModalOpen(false);
                      }
                    }}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors duration-200"
                  >
                    Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default TablePage;
