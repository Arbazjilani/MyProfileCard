import React from "react";

export default function ButtonComponent({ text, icon }) {
  return (
    <button className="flex items-center justify-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-lg">
      {icon}
      <span>{text}</span>
    </button>
  );
}

