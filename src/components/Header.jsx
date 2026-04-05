const Header = ({ onMenuClick }) => {
  return (
    <div className="flex items-center justify-between px-6 py-3 bg-secondary text-white">
      <div className="flex items-center gap-4">
           <button
          className="md:hidden text-xl"
          onClick={onMenuClick}
        >
          ☰
        </button>
        <h1 className="font-semibold text-lg">Workspace</h1>
        <select className="bg-primary px-2 py-1 rounded-1 text-sm">
          <option>Workspace 1</option>
        </select>
      </div>

      <input
        type="text"
        placeholder="Search..."
        className="px-3 py-1 rounded bg-change  text-white w-1/3"
      />

      <div className="flex items-center gap-4">
        <span>🔔</span>
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          GK
        </div>
      </div>
    </div>
  );
};

export default Header;