import React from "react";
import { IoMdClose } from "react-icons/io";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-5xl w-full relative min-h-[80vh] max-h-[90vh]">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:bg-gray-200 px-4 py-2 rounded-2 transition-colors duration-200 ease-in-out float-right"
          onClick={onClose}
        >
          <IoMdClose />
        </button>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
