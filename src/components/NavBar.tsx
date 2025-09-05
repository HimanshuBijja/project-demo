"use client";

import {
  ChevronDown,
  ChevronUp,
  Menu,
  MoreHorizontal,
  MoveRight,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

const NavBar = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  if (isMobile) {
    return (
      <nav className="px-4 py-6 mx-auto h-[88px]">
        <div className="flex flex-row justify-between items-center">
          <div className="flex flex-row gap-[60px] items-center">
            <div className="w-[190px] h-[30px] relative">
              <Image
                src="/logo.svg"
                alt="Logo"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <Menu className="text-foreground" />
        </div>
      </nav>
    );
  }

  return (
    <nav className="px-16 py-6 mx-auto h-[88px]">
      <div className="flex flex-row justify-between items-center">
        <div className="flex flex-row gap-[60px] items-center">
          <div className="w-[190px] h-[30px] relative">
            <Image src="/logo.svg" alt="Logo" fill className="object-contain" />
          </div>
          <NavBarItems />
        </div>
        <div className="flex flex-row gap-8 items-center text-[#6C7989]">
          <span>Pricing</span>
          <span>Login</span>

          <Button className="text-foreground" variant="outline">
            Get Started
            <MoveRight />
          </Button>
        </div>
      </div>
    </nav>
  );
};

const navItems = [
  {
    label: "Products",
  },
  {
    label: "Solutions",
  },
  {
    label: "Resources",
  },
  {
    label: "Integrations",
  },
];

function NavBarItems() {
  const [currentRoute, setCurrentRoute] = useState("Products");

  return (
    <div className="flex flex-row gap-4">
      {navItems.map((item) =>
        item.label === "Products" ? (
          <div
            key={item.label}
            className="flex items-center gap-1 bg-foreground/8 p-[10px] rounded-[10px]"
          >
            <span className="text-foreground">{item.label}</span>
            <ChevronUp />
          </div>
        ) : (
          <div
            key={item.label}
            className="flex items-center gap-1 cursor-pointer text-[#6C7989]"
            onClick={() => setCurrentRoute(item.label)}
          >
            <span>{item.label}</span>
            <ChevronDown />
          </div>
        )
      )}
    </div>
  );
}

export default NavBar;
