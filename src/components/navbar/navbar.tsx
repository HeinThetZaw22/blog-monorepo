import React from "react";
import { MenuItem } from "./menu-item";
import { getSession } from "@/lib/session";
import LoginButton from "./login-button";
import RegisterButton from "./register-button";
import { NavUser } from "./nav-user";

const Navbar = async () => {
  const session = await getSession();
  return (
    <nav className=" px-8 py-2">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-bold">MaiBlog</div>
        <ul className="flex items-center space-x-6">
          <MenuItem href="/" label="Home" />
          <MenuItem href="/about" label="About" />
          <MenuItem href="/contact" label="Contact" />
          {session && session?.user ? (
            <NavUser user={session?.user} />
          ) : (
            <>
              <LoginButton />
              <RegisterButton />
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
