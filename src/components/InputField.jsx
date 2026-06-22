import { useState } from "react";

export default function InputField({
  type,
  name,
  placeholder,
  value,
  onChange,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="relative w-full mb-4">

      <input
        type={isPassword ? (showPassword ? "text" : "password") : type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-3 pr-12 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

        {/*SHOW/HIDE BUTTON*/}
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-600 hover:text-black"
        >
          {showPassword ? "🙈" : "👁"}
        </button>
      )}

    </div>
  );
}