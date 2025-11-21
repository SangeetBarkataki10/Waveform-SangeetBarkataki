interface ButtonProps {
    onClick: () => void;
    title: string;
}

export default function Button({ onClick, title }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-gray-500 hover:bg-gray-700 text-black font-bold w-100 py-2 rounded"
    >
      {title}
    </button>
  );
}