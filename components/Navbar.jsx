"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { SiSuzuki } from "react-icons/si";
import { MdAddCall } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { usePathname, useRouter } from "next/navigation";
import jwt from "jsonwebtoken";
import Cookies from "js-cookie";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ModeToggle } from "./theme-btn";
import { Button } from "./ui/button";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const navItems = [
    { name: "New Cars", slug: "/" },
    { name: "Blogs", slug: "/blog" },
    { name: "Create Enquiry", slug: "/enquiry" },
  ];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header
      className={`shadow sticky z-50 top-0 bg-background/50 backdrop-blur dark:bg-gray-900`}
    >
      <nav className="nav flex justify-between items-center">
        {/* Brand logo */}
        <ul>
          <li className="flex items-center mx-4 lg:my-0 my-4">
            <SiSuzuki className="mx-2" size={20} color="#551A8B" />
            <span className="md:text-md text-xs text-[#551A8B]">
              ChaloCarDekho
            </span>
          </li>
        </ul>

        {/* Desktop Nav */}
        <ul className={`lg:flex hidden`}>
          {navItems.map((item) =>
            item.slug ? (
              <li className="m-4" key={item.name}>
                <Link
                  href={item.slug}
                  className={`text-base font-semibold transition-transform duration-300 transform hover:scale-105 ease-in-out ${
                    pathname === item.slug ? "text-[#551A8B]" : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ) : null
          )}

          {/* Show Dashboard link only to admin */}
          {user?.role === "admin" && (
            <li className="m-4">
              <Link
                href="/dashboard"
                className="text-base font-semibold text-red-500"
              >
                Admin Dashboard
              </Link>
            </li>
          )}
        </ul>

        <div className="flex items-center">
          <ul>
            {/* Login / Logout */}
            <li className="flex items-center lg:flex hidden mx-6 cursor-pointer">
              {user ? (
                <>
                  <span className="mr-2 text-sm">Hi, {user.userName}</span>
                  <Button variant="outline" onClick={handleLogout}>
                    Logout
                  </Button>
                </>
              ) : (
                <Button variant="outline" onClick={() => router.push("/login")}>
                  Login
                </Button>
              )}
            </li>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger className="flex items-center lg:hidden mr-4">
                <GiHamburgerMenu
                  size={24}
                  color="gray"
                  className="cursor-pointer"
                  onClick={() => setIsShow((prev) => !prev)}
                />
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle className={`flex items-center`}>
                    <SiSuzuki className="mx-2" size={20} color="pink" />
                    Nexa Bariatu
                  </SheetTitle>
                  <SheetDescription className={`flex flex-col items-center`}>
                    {navItems.map((item) =>
                      item.slug ? (
                        <Link
                          key={item.name}
                          href={item.slug}
                          className={`text-base font-semibold m-1 ${
                            pathname === item.slug ? "text-pink-300" : ""
                          }`}
                        >
                          {item.name}
                        </Link>
                      ) : null
                    )}
                    {/* Admin dashboard in mobile menu */}
                    {user?.role === "admin" && (
                      <Link
                        href="/dashboard"
                        className="text-base font-semibold text-red-500"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>
          </ul>

          <span className="mr-4">
            <ModeToggle />
          </span>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
