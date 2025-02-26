import React from "react";
import { Search } from "lucide-react"; // Importing the search icon from Lucide React

const SearchBarBlog = ({ placeholder, onSearch, className, ...rest }) => {
  const handleChange = (e) => {
    const searchTerm = e.target.value;
    if (onSearch) {
      onSearch(searchTerm); // Call onSearch on every input change
    }
  };

  return (
    <div className="relative flex items-center">
      <input
        type="text"
        name="search"
        placeholder={placeholder}
        className={`w-[250px] h-[37px] px-4 py-2 text-text font-medium bg-white border border-primary rounded-md pl-10 ${className}`}
        onChange={handleChange} // Trigger search on change
        {...rest}
      />
      <Search className="absolute left-3 h-4 w-4 text-primary" /> Lucide React Icon
    </div>
  );
};

export default SearchBarBlog;
