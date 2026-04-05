const Card = () => {
  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white">
      <div className="flex justify-between">
        <h3 className="font-medium">Test</h3>
        <span>⋮</span>
      </div>

      <p className="text-sm text-gray-500 mt-2">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
      </p>

      <p className="text-xs text-gray-400 mt-4">
        Created On: 14/07/2025
      </p>
    </div>
  );
};

export default Card;