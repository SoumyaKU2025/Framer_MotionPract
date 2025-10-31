import React, { useState } from "react";

function ReadMoreText({ text, maxLength = 150 }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!text) return null;

  const toggleExpand = () => setIsExpanded(!isExpanded);

  const displayText =
    !isExpanded && text.length > maxLength
      ? text.slice(0, maxLength) + "..."
      : text;

  return (
    <div className="flex flex-col gap-1">
      <span className="text-sm font-normal text-neutral-600">
        {displayText}
      </span>
      {text.length > maxLength && (
        <button
          onClick={toggleExpand}
          className="text-blue-600 text-xs font-medium self-start hover:underline hover:bg-white"
        >
          {isExpanded ? "Read Less" : "Read More"}
        </button>
      )}
    </div>
  );
}

export default ReadMoreText;
