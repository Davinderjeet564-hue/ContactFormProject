import React from "react";
import ThemeToggle from "./ThemeToggle";

function Header() {
  return (
    <div className="flex justify-between items-center bg-gray-300 dark:bg-gray-800 w-screen p-4 transition-colors duration-500">
      <h1 className="text-3xl text-black dark:text-white ml-5 font-semibold">
        Contact Form
      </h1>
      <ThemeToggle />
    </div>
  );
}

export default Header;
