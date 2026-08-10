"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/solutions", label: "Solutions" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const query = search.trim().toLowerCase();

    if (!query) return;

    const result = links.find(
      (link) =>
        link.label.toLowerCase().includes(query) ||
        link.href.toLowerCase().includes(query)
    );

    if (result) {
      window.location.href = result.href;
    } else {
      alert(`No results found for "${search}"`);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <span className="gradient-bg flex h-9 w-9 items-center justify-center rounded-xl font-display text-sm font-bold text-white">
            RK
          </span>

          <span className="font-display text-base font-semibold text-text">
            Home<span className="gradient-text">Tech</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-text-secondary lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-text"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">

          {/* Search */}
          {searchOpen ? (
            <form
              onSubmit={handleSearch}
              className="flex items-center overflow-hidden rounded-full border border-white/10 bg-white/5"
            >
              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-40 bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-text-secondary"
              />

              <button
                type="submit"
                aria-label="Submit search"
                className="flex h-10 w-10 items-center justify-center text-text-secondary transition hover:text-text"
              >
                <Search size={17} />
              </button>
            </form>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-text-secondary transition hover:text-text"
            >
              <Search size={17} />
            </button>
          )}

          <a href="/book-consultation">
  <Button>
    Book Demo
  </Button>
</a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-text lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </Container>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-white/5 bg-background/95 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col space-y-6 px-6 py-6 text-sm font-medium text-text-secondary">

            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="transition hover:text-text"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Search */}
            <form
              onSubmit={handleSearch}
              className="flex items-center rounded-xl border border-white/10 bg-white/5"
            >
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-text-secondary"
              />

              <button
                type="submit"
                className="px-4 text-text-secondary"
              >
                <Search size={18} />
              </button>
            </form>

            <div className="pt-2">
              <Button className="w-full">Book Demo</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}