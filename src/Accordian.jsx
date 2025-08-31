import React, { useState } from 'react';

const Accordion = () => {
  const [activeIndex, setActiveIndex] = useState(0); // default open first accordion

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const accordions = [
    
    {
      title: 'Accordion #1',
      content: (
        <p className="text-gray-800 dark:text-neutral-200">
          <em>This is the first item's accordion body.</em> It is hidden by default,
          until the collapse plugin adds the appropriate classes that we use to style
          each element.
        </p>
      ),
    },
    {
      title: 'Accordion #2',
      content: (
        <p className="text-gray-800 dark:text-neutral-200">
          <em>This is the second item's accordion body.</em> It is hidden by default,
          until the collapse plugin adds the appropriate classes.
        </p>
      ),
    },
    {
      title: 'Accordion #3',
      content: (
        <p className="text-gray-800 dark:text-neutral-200">
          <em>This is the third item's accordion body.</em> It is hidden by default,
          until the collapse plugin adds the appropriate classes.
        </p>
      ),
    },
  ];

  return (
    <div className="space-y-2">
      {accordions.map((item, index) => (
        <div key={index} className="border rounded-lg">
          <button
            onClick={() => toggleAccordion(index)}
            className={`py-3 inline-flex items-center gap-x-3 w-full font-semibold text-start text-gray-800 
              hover:text-gray-500 focus:outline-hidden focus:text-gray-500 rounded-lg 
              dark:text-neutral-200 dark:hover:text-neutral-400 dark:focus:text-neutral-400
              ${activeIndex === index ? 'text-blue-600 dark:text-blue-500' : ''}`}
          >
            {/* Plus Icon */}
            <svg
              className={`${activeIndex === index ? 'hidden' : 'block'} size-3.5`}
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14"></path>
              <path d="M12 5v14"></path>
            </svg>

            {/* Minus Icon */}
            <svg
              className={`${activeIndex === index ? 'block' : 'hidden'} size-3.5`}
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14"></path>
            </svg>

            {item.title}
          </button>

          {/* Accordion Content */}
          <div
            className={`transition-[max-height] duration-300 overflow-hidden ${
              activeIndex === index ? 'max-h-40 p-3' : 'max-h-0'
            }`}
          >
            {item.content}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
