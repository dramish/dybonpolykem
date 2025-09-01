"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import LOGO from "@/assets/dybon-logo.webp";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { HamburgerMenuIcon } from "@radix-ui/react-icons";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 1);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full h-[70px] py-0 transition-colors duration-300 ${isScrolled ? "bg-white/50 shadow-sm backdrop-blur-3xl" : ""}`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center px-5 h-full pt-3">
        <Link href="/">
          <Image
            src={LOGO}
            width={200}
            alt="DYBON POLYKEM"
            priority
            className="object-contain h-[300px]"
          />
        </Link>
        <div className="ml-auto hidden items-center gap-12 lg:flex">
          <Link href="/products">
            <Button className="px-1 font-bold text-black/80" variant="link">
              Products
            </Button>
          </Link>
          <Link href="/contact-us">
            <Button className="bg-gradient-to-r from-[rgb(120,75,132)] to-[rgb(120,75,132)] px-6 py-3 font-bold hover:from-[rgb(120,75,132)] hover:to-[rgb(120,75,132)]">
              Contact Us
            </Button>
          </Link>
        </div>
        <div className="ml-auto flex items-center lg:hidden">
          <Drawer>
            <DrawerTrigger>
              <HamburgerMenuIcon className="size-7 text-black/80" />
            </DrawerTrigger>
            <DrawerContent>
              <div className="flex flex-col gap-4 px-5 py-4">
                <div className="text-center">
                  <Link href="/">Home</Link>
                </div>
                <div className="text-center">
                  <Link href="/products">Products</Link>
                </div>
                <div className="text-center">
                  <Link href="/contact-us">Get in Touch</Link>
                </div>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </nav>
  );
}
