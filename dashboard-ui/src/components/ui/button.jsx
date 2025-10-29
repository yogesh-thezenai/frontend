export function Button({ children, className, ...props }) {
  return (
    <button
      className={`px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 ${className || ""}`}
      {...props}
    >
      {children}
    </button>
  );
}
