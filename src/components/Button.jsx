import React from "react";

const variants = {
  primary: "rounded-md bg-slate-800 px-4 py-2 text-white hover:bg-slate-700",
  danger: "rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600",
  card: "flex h-64 w-56 flex-col overflow-hidden rounded-md border-t-8 border-t-red-400 bg-yellow-50 text-left text-slate-800 shadow-md hover:shadow-lg",
  chip: "rounded-full border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700 hover:bg-slate-100",
};

export default function Button({
  variant = "primary",
  type = "button",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`cursor-pointer ${variants[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
}
