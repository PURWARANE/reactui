import { useEffect, useState } from "react";

const Modal = ({ isOpen, onClose }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setShow(true), 10); // trigger animation
    } else {
      setShow(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div
        className="flex-1 bg-black bg-opacity-30"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div
        className={`bg-white  w-[420px] shadow-lg transform transition-transform duration-300 ${
          show ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-5 flex flex-col h-full">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">
              Create New Knowledge Base
               <p className="text-sm font-light text-grey">Best for quick answers from documents, websites and text files </p>
            </h2>
           
            <button onClick={onClose}>✕</button>
          </div>

          {/* Body */}
          <div className="flex-1 space-y-4">
            <p className="mt-1">Name (Cannot be edited later)*</p>
            <input
              type="text"
              placeholder="Name"
              className="w-full border px-3 py-1 rounded"
            />

            <p className="mt-1">Description</p>
            <textarea
              placeholder="Description"
              className="w-full border px-3 py-0 mt-1 rounded h-24"
            />
            <p className="mt-1">Vector Store *</p>
            <select name="" id=""  className="w-full border px-3 py-1 rounded">
                <option value="" className="text-grey">Qadrant</option>
            </select>
            <p className="mt-1">LLM Embedding Model*</p>
            <select name="" id=""  className="w-full border px-3 py-1 rounded">
                <option value="" className="text-grey">text-embedding-ada-002</option>
            </select>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={onClose}>Cancel</button>
            <button className="bg-primary text-white px-4 py-1 rounded">
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;