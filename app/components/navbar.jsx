"use client";

import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const links = [
  { href: "/#about", label: "ABOUT" },
  { href: "/#experience", label: "EXPERIENCE" },
  { href: "/#skills", label: "SKILLS" },
  { href: "/#projects", label: "PROJECTS" },
  { href: "/#education", label: "EDUCATION" },
  { href: "/blog", label: "BLOGS" },
  { href: "/#contact", label: "CONTACT" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-transparent">
      <div className="flex items-center justify-between py-5">
        <div className="flex flex-shrink-0 items-center">
          <Link href="/" className=" text-brand-light text-3xl font-bold">
            {personalData.shortName}
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden rounded-md p-2 text-white transition-colors hover:text-brand-light"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navbar-default"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>

        <ul className="hidden md:flex md:flex-row md:space-x-1 text-sm" id="navbar-default">
          {links.map((link) => (
            <li key={link.href}>
              <Link className="block px-4 py-2 no-underline outline-none hover:no-underline" href={link.href}>
                <div className="text-sm text-white transition-colors duration-300 hover:text-brand-light">{link.label}</div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <ul className="md:hidden mb-4 flex flex-col rounded-lg border border-[#34343b] bg-[#202025] py-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                className="block px-5 py-3 text-sm text-white no-underline transition-colors hover:text-brand-light"
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
