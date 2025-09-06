'use client'; // if using App Router and want client-side interactivity

import React from "react";
import Link from "next/link";
import { IoLogoAngular } from "react-icons/io";

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-y">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-4 lg:py-4">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center">
              <IoLogoAngular size={40} color="red" />
              <h2 className="mb-6 text-sm font-semibold text-gray-100 uppercase">
                Md asif alam
              </h2>
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-8 sm:gap-4 sm:grid-cols-3">
            <div>
              <h2 className="mb-4 text-sm font-semibold text-gray-100 uppercase">
                Resources
              </h2>
              <ul className="text-gray-400 font-medium">
                <li className="mb-2">
                  <Link href="/" className="hover:underline">Home</Link>
                </li>
                <li>
                  <Link href="/about" className="hover:underline">About</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-semibold text-gray-100 uppercase">
                Follow us
              </h2>
              <ul className="text-gray-400 font-medium">
                <li className="mb-2">
                  <a
                    href="https://facebook.com"
                    className="hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <Link href="/" className="hover:underline">YouTube</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-4 text-sm font-semibold text-gray-100 uppercase">
                Legal
              </h2>
              <ul className="text-gray-400 font-medium">
                <li className="mb-2">
                  <Link href="#" className="hover:underline">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="#" className="hover:underline">Terms & Conditions</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-4 border-gray-200 sm:mx-auto lg:my-6" />
        <div className="sm:flex sm:gap-x-3 sm:items-center sm:flex-row-reverse justify-between">
          <div className="flex mt-2 space-x-5 sm:justify-center sm:mt-0">
            {/* Icons with # as hrefs (replace with real URLs) */}
            {["Facebook page", "Discord community", "Twitter page", "GitHub account", "Dribbble account"].map((label, index) => (
              <Link key={index} href="#" className="text-gray-400 hover:text-gray-100">
                <span className="sr-only">{label}</span>
                {/* Place the corresponding SVG icons here as needed */}
              </Link>
            ))}
          </div>
          <span className="text-sm text-gray-400 sm:text-center">
            © 2024{" "}
            <a href="https://hiteshchoudhary.com/" className="hover:underline">
              chalocardekho
            </a>
            . All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
