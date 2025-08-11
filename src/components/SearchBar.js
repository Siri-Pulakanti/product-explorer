import React, { useEffect, useRef, useState } from "react";

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={handleChange}
      style={{ padding: "0.5rem", marginBottom: "10px", width: "250px" }}
    />
  );
}

export default SearchBar;
