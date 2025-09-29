//Types
import { TableSearchProps } from "../../types";

const TableSearch = ({ value, onChange }: TableSearchProps) => {
  return (
    <input
      placeholder="Search..." // Search input
      value={value} // Controlled value
      onChange={(e) => onChange(e.target.value)} // Change handler
      className="w-full border rounded px-4 py-2"
    />
  );
};
export default TableSearch;
