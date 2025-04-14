"use client";

import Link from "next/link";
import { Navbar, NavbarContent, NavbarItem } from "@heroui/react";

const AppNavbar: React.FC = () => {
  return (
    <Navbar className="bg-blue-600 text-white px-6 py-4 shadow-md flex flex-wrap justify-between items-center">
      <Link
        href="/"
        className="text-2xl font-bold hover:underline transition-all"
      >
        Meme Directory
      </Link>

      <NavbarContent className="flex gap-6 mt-2 sm:mt-0">
        <NavbarItem>
          <Link href="/table" className="hover:text-gray-200 transition-colors">
            Meme Table
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link href="/list" className="hover:text-gray-200 transition-colors">
            Meme List
          </Link>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
};

export default AppNavbar;
