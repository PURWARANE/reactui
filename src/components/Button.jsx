const Button = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-primary text-white px-4 py-2 rounded-md hover:opacity-90"
    >
      + Create New
    </button>
  );
};

export default Button;