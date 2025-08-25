// src/components/Navbar.jsx
import React from "react";
import LogoutButton from "./LogoutButton";

export default function Navbar({ title }) {
  return (
    <nav className="flex justify-between items-center bg-blue-600 text-white px-6 py-4 rounded-b-lg shadow-md mb-6">
      <h1 className="text-2xl font-bold">{title}</h1>
      <LogoutButton />
      
    </nav>
  );
}
