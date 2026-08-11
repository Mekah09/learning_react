// import { useParams } from "react-router-dom";
import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <nav className="bg-black p-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-white font-bold text-xl">My Products</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <NavLink to={"/"}
                  style={({ isActive }) => ({
                    color: isActive ? "white" : "gray",
                    fontWeight: isActive ? "bold" : "normal"
                  })}
                >
                  Product
                </NavLink>
                <NavLink to={"/productdetails"}
                  style={({ isActive }) => ({
                    color: isActive ? "white" : "gray",
                    fontWeight: isActive ? "bold" : "normal"
                  })}
                >
                  Product Details
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavBar 