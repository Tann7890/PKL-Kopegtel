import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const ExpandedMessage = ({ message, maxLength = 80 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex items-center justify-between">
      <span>
        {isExpanded
          ? message
          : message.slice(0, maxLength) +
            (message.length > maxLength ? "..." : "")}
      </span>
      {message.length > maxLength && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="ml-2 text-blue-500 hover:text-blue-700 transition"
        >
          {isExpanded ? <FaEyeSlash /> : <FaEye />}
        </button>
      )}
    </div>
  );
};

export default ExpandedMessage;
