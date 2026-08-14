import React from "react";
interface props{
  placeholder:string;
  height?:string;
  name:string;
}
function Inbox({ placeholder, height = "40", name }:props) {
  return (
    <>
      {height > "40" ? (
        <textarea
          name={name}
          placeholder={placeholder}
          required
          style={{ height: `${height}px` }}
          className="w-full border border-gray-500 rounded-lg mt-2 
          text-gray-300 px-2 py-2 bg-transparent resize-none 
          outline-none focus:border-[#8245ec]"
        />
      ) : (
        <input
          name={name}
          placeholder={placeholder}
          required
          style={{ height: `${height}px` }}
          className="w-full border border-gray-500 rounded-lg mt-2 
          text-gray-300 px-2 bg-transparent 
          outline-none focus:border-[#8245ec]"
        />
      )}
    </>
  );
}

export default Inbox;
