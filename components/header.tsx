'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';

const routes = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "Sobre" },
  { href: "/#services", label: "Serviços" },
  { href: "/vagas", label: "Trabalhe conosco" }
];

const Header = () => {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHomePage) {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHomePage]);

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 w-full px-4 py-3 transition-all duration-300 z-50 ${isScrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
        }`}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center space-x-3">
          <Link href={"/"}>
        
            <Image
              src={"/assets/logo.png"}
              width={200}
              height={200}
              alt="Logo"
              className="relative z-10"
              priority
            />
          </Link>
        </div>

        <Button
          className="text-white lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? "✖" : "☰"}
        </Button>

        <nav
          className={`flex-col lg:flex-row lg:flex ${isMenuOpen ? "flex" : "hidden"
            } lg:space-x-6 lg:items-center absolute lg:relative top-full left-0 w-full lg:w-auto bg-black/90 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none lg:shadow-none shadow-lg`}
        >
          <ul className="flex flex-col lg:flex-row lg:space-x-6 space-y-4 lg:space-y-0 p-4 lg:p-0">
            {routes.map((route, index) => (
              <li key={index}>
                {route.href.startsWith("#") ? (
                  <a className="nav-link scrollto text-white" href={route.href}>
                    {route.label}
                  </a>
                ) : (
                  <Link href={route.href} className="nav-link scrollto text-white">
                    {route.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;