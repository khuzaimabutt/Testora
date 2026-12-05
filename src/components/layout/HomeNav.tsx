import Wordmark from "./Wordmark";
import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { Menu } from "lucide-react";
import ScrolledBar from "./ScrolledBar";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Demo mode", href: "/demo" },
  { label: "Sample test", href: "/sample-test" },
  { label: "Tests", href: "#feature-test" },
  { label: "About Us", href: "#about-us" },
];

export default function HomeNav() {
  return (
    <ScrolledBar>
      <div className="flex items-center justify-between px-6 sm:px-10 py-4">
        <Link href="/" aria-label="Testora home">
          <Wordmark />
        </Link>
        <div className="hidden md:flex md:gap-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold leading-6 text-gray-900"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Button asChild className="bg-gray-900 text-white hover:bg-black">
            <Link href="/sign-in">Login</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="grid gap-6 mt-8 text-lg font-semibold">
                {navLinks.map((link, i) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="stagger-item"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </ScrolledBar>
  );
}
