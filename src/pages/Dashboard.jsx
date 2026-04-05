import { useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import Button from "../components/Button";
import Modal from "../components/Modal";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

const Dashboard = () => {
  const [open, setOpen] = useState(false);

  // 👉 Dummy data (replace with real later)
  const data = Array.from({ length: 23 });

  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(6);

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const startIndex = (page - 1) * rowsPerPage;
  const currentData = data.slice(startIndex, startIndex + rowsPerPage);
const [showSidebar, setShowSidebar] = useState(false);
  return (
    <div className="h-screen flex flex-col">

   <Header onMenuClick={() => setShowSidebar(true)} />

      <div className="flex flex-1">
{showSidebar && (
  <div className="fixed inset-0 z-50 flex">

    {/* Overlay */}
    <div
      className="flex-1 bg-black bg-opacity-30"
      onClick={() => setShowSidebar(false)}
    />

    {/* Sidebar Drawer */}
 <div className="w-64 bg-white h-full p-4 shadow-lg">
  <Sidebar />
</div>

  </div>
)}
<div className="hidden md:block">
  <Sidebar />
</div>
        <div className="flex-1 p-6">

          {/* Top Section */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Knowledge Base</h2>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search..."
                className="border px-3 py-1 rounded"
              />
              <Button onClick={() => setOpen(true)} />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentData.map((_, i) => (
              <Card key={i} />
            ))}
          </div>

          {/* Pagination */}
<div className="flex flex-col md:flex-row md:items-center md:justify-end gap-3 mt-6 text-sm">
            {/* Rows per page */}
            <div className="flex items-center gap-2">
              <span>Rows per page:</span>
              <select
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setPage(1);
                }}
                className="border px-2 py-1 rounded"
              >
                <option value={6}>6</option>
                <option value={9}>9</option>
                <option value={12}>12</option>
              </select>
            </div>

            {/* Count */}
            <div>
              {startIndex + 1}–
              {Math.min(startIndex + rowsPerPage, data.length)} of {data.length}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-2">

              {/* Previous */}
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100 disabled:opacity-40"
              >
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>

              {/* Next */}
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="w-8 h-8 flex items-center justify-center border rounded hover:bg-gray-100 disabled:opacity-40"
              >
                <FontAwesomeIcon icon={faChevronRight} />
              </button>

            </div>

          </div>

        </div>

      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default Dashboard;