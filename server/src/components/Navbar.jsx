import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between rounded-[10px] bg-white p-[15px]">
      <h2 className="text-xl font-semibold">My Notes</h2>

      <div className="flex items-center">
        <Link className="m-[10px] text-black no-underline hover:underline" to="/">Home</Link>
        <Link className="m-[10px] text-black no-underline hover:underline" to="/archive">Archive</Link>
      </div>
    </nav>
  );
}

export default Navbar;