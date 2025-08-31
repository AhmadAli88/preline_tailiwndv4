import React, { useState } from "react";

const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Open Modal Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg 
          border border-transparent bg-blue-600 text-white hover:bg-blue-700 
          focus:outline-hidden focus:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
      >
        Open modal
      </button>

      {/* Overlay & Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-opacity"
          role="dialog"
          aria-modal="true"
        >
          <div className="sm:max-w-lg sm:w-full mx-3 sm:mx-auto bg-white border border-gray-200 shadow-xl rounded-xl dark:bg-neutral-800 dark:border-neutral-700">
            {/* Header */}
            <div className="flex justify-between items-center py-3 px-4 border-b border-gray-200 dark:border-neutral-700">
              <h3 className="font-bold text-gray-800 dark:text-white">
                Modal title
              </h3>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="size-8 inline-flex justify-center items-center rounded-full 
                  bg-gray-100 text-gray-800 hover:bg-gray-200 focus:outline-hidden 
                  focus:bg-gray-200 dark:bg-neutral-700 dark:hover:bg-neutral-600 
                  dark:text-neutral-400 dark:focus:bg-neutral-600"
              >
                <svg
                  className="size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="p-4 overflow-y-auto">
              <p className="mt-1 text-gray-800 dark:text-neutral-400">
                This is a wider card with supporting text below as a natural
                lead-in to additional content.
              </p>
            </div>

            {/* Footer */}
            <div className="flex justify-end items-center gap-x-2 py-3 px-4 border-t border-gray-200 dark:border-neutral-700">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium 
                  rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm 
                  hover:bg-gray-50 focus:outline-hidden focus:bg-gray-50 
                  dark:bg-neutral-800 dark:border-neutral-700 dark:text-white 
                  dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
              >
                Close
              </button>
              <button
                type="button"
                className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium 
                  rounded-lg border border-transparent bg-blue-600 text-white 
                  hover:bg-blue-700 focus:outline-hidden focus:bg-blue-700"
              >
                Save changes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Modal;
