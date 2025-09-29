const TableHeader = ({ title }: { title: string }) => {
  return (
    <div className="p-5 h-12 w-full flex justify-between items-center group bg-white">
      <h1 className="text-lg font-bold text-secondary">{title}</h1>
    </div>
  );
};

export default TableHeader;
