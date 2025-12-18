import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";
import Username from "../features/user/Username";

function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-yellow-500 px-4 py-3 uppercase sm:flex-nowrap sm:px-6">
      <Link
        to="/"
        className="w-full text-center text-sm font-semibold tracking-widest sm:w-auto sm:text-left sm:text-base"
      >
        Fast React Pizza Co.
      </Link>

      <div className="order-3 w-full sm:order-none sm:w-auto">
        <SearchOrder />
      </div>

      <div className="order-2">
        <Username />
      </div>
    </header>
  );
}

export default Header;
