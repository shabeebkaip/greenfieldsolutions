"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/shared/Logo";
import { NavLinks } from "./NavLinks";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav-content"
        >
          <MenuIcon className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        id="mobile-nav-content"
        side="right"
        showCloseButton={false}
        className="w-full! sm:max-w-full! gap-0 p-0"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-6">
          <SheetClose asChild>
            <Link href="/" aria-label="Go to homepage" onClick={() => setOpen(false)}>
              <Logo className="h-8" />
            </Link>
          </SheetClose>

          <SheetClose asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Close navigation menu"
            >
              <XIcon className="size-5" />
            </Button>
          </SheetClose>
        </div>

        {/* Navigation */}
        <div className="flex flex-1 items-center justify-center px-6 py-16">
          <NavLinks
            variant="mobile"
            onItemClick={() => setOpen(false)}
          />
        </div>

        {/* CTA */}
        <div className="border-t border-border px-6 py-8">
          <Button variant="primary" size="xl" className="w-full" asChild>
            <Link href="#contact" onClick={() => setOpen(false)}>
              Request Consultation
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
