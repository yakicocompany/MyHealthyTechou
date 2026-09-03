import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ImageComponent from "./Image";
import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from '@clerk/clerk-react';


const Navbar = () => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div className="w-full h-16 p-5 md:h-20 flex items-center justify-between bg-[#713200] ">
      {/* LOGO */}
      <Link to="/" className="flex items-center gap-4 text-2xl font-bold hover:opacity-80 transition-opacity">
        <ImageComponent src="logo.png" width={120} height={120} alt="Logo" />
        <span>My Healthy Techou</span>
      </Link>

      {/* MOBILE MENU */}
      <div className="md:hidden">
        {/* MOBILE BUTTON */}
        <div
          className="cursor-pointer text-4xl"
          onClick={() => setOpen((prev) => !prev)}
        >
          <div className="flex flex-col gap-[5.4px]">
            <div
              className={`h-[3px] rounded-md w-6 bg-black origin-left transition-all ease-in-out ${
                open ? "rotate45" : ""
              }`}
            />
            <div
              className={`h-[3px] rounded-md w-6 bg-black transition-all ease-in-out ${
                open ? "opacity-0" : ""
              }`}
            />
            <div
              className={`h-[3px] rounded-md w-6 bg-black origin-left transition-all ease-in-out ${
                open ? "-rotate-45" : ""
              }`}
            />
          </div>
        </div>

        {/* MOBILE LINK LIST */}
        <div
          className={`w-full h-screen bg-[#713200] flex flex-col items-center justify-center gap-8 font-medium text-lg absolute top-16 transition-all ease-in-out ${
            open ? "-right-0" : "-right-[100%]"
          }`}
        >
          <NavLink to="/" className={({ isActive }) => isActive ? "text-yellow-300" : ""}>Home</NavLink>
          <NavLink to="/trending" className={({ isActive }) => isActive ? "text-yellow-300" : ""}>Trending</NavLink>
          <NavLink to="/popular" className={({ isActive }) => isActive ? "text-yellow-300" : ""}>Most Popular</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "text-yellow-300" : ""}>About</NavLink>
          <div>
            <SignedOut>
              <NavLink to="/login">
                <button className="py-2 px-4 rounded-3xl bg-white text-black">
                Login 
                </button>
              </NavLink>
            </SignedOut>
          {/* Show the user button when the user is signed in */}
          <SignedIn>
            <UserButton />
          </SignedIn>
          </div>
        </div>
      </div>

        {/* DESKTOP MENU */}
      <div className="hidden md:flex items-center gap-8 xl:gap-12 font-medium">
        <NavLink to="/" className={({ isActive }) => isActive ? "text-yellow-300" : ""}>Home</NavLink>
        <NavLink to="/trending" className={({ isActive }) => isActive ? "text-yellow-300" : ""}>Trending</NavLink>
        <NavLink to="/popular" className={({ isActive }) => isActive ? "text-yellow-300" : ""}>Most Popular</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "text-yellow-300" : ""}>About</NavLink>
        
         {/* Show the sign-in and sign-up buttons when the user is signed out */}
      <SignedOut>
        <NavLink to="/login">
            <button className="py-2 px-4 rounded-3xl bg-white text-black">
              Login 
            </button>
        </NavLink>
      </SignedOut>
      {/* Show the user button when the user is signed in */}
      <SignedIn>
        <UserButton />
      </SignedIn>

      </div>
    </div>
  );
};

export default Navbar;
