"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const handleLinkClick = useCallback(() => {
    setOpen(false);
  }, []);

  const handleOpenChange = useCallback((nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        triggerRef.current?.focus();
      }, 0);
    }
  }, []);

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={handleOpenChange}>
        <SheetTrigger
          render={
            <Button
              ref={triggerRef}
              variant="ghost"
              size="icon-sm"
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              aria-label="Open navigation menu"
            />
          }
        >
          <Menu className="h-6 w-6 text-on-surface" />
        </SheetTrigger>
        <SheetContent side="right" id="mobile-nav-menu" className="bg-surface-container-lowest">
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-2 p-4 pt-8">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={handleLinkClick}
                    className={cn(
                      "block rounded-lg px-4 py-3 text-body-lg font-medium transition-colors",
                      pathname === item.href
                        ? "bg-primary-fixed text-accent-foreground font-bold"
                        : "text-on-surface hover:bg-surface-container-high"
                    )}
                    aria-current={
                      pathname === item.href ? "page" : undefined
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="mt-4">
                <Link
                  href="/contact"
                  onClick={handleLinkClick}
                  className="block text-center px-5 py-3 bg-primary text-primary-foreground text-label-lg rounded-lg hover:bg-primary-container transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
