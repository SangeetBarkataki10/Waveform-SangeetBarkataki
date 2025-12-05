interface ButtonProps {
  onClick: () => void;
  title: string;
}

export default function Button({ onClick, title }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-100 rounded bg-gray-500 py-2 font-bold text-black hover:bg-gray-700"
    >
      {title}
    </button>
  );
}
