const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">
        AI Complaint System
      </h1>

      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg">
        New Complaint
      </button>
    </nav>
  );
};

export default Navbar;