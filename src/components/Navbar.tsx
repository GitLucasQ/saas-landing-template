"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky w-full h-16 bg-background text-white sm:px-8 top-0 z-50 border-b border-slate-800 backdrop-blur supports-[backdrop-filter]:bg-background/60 supports-[backdrop-filter]:backdrop-blur">
            <div className="flex h-14 items-center">
                <div className="flex items-center justify-between w-full px-4 sm:px-0">
                    <Link className="flex items-center space-x-2" href="/">
                        <span className="font-bold text-primary text-xl">My App</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                        <Link href="#home" className="transition-colors hover:text-primary">
                            Home
                        </Link>
                        <Link href="#features" className="transition-colors hover:text-primary">
                            Features
                        </Link>
                        <Link href="#pricing" className="transition-colors hover:text-primary">
                            Pricing
                        </Link>
                        <Link href="#testimonials" className="transition-colors hover:text-primary">
                            Testimonials
                        </Link>
                        <Link href="#faq" className="transition-colors hover:text-primary">
                            FAQ
                        </Link>
                    </nav>

                    <div className="flex items-center space-x-2">
                        {/* Desktop CTA Button */}
                        <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="hidden md:flex border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                        >
                            <a href="#contact">Get In Touch</a>
                        </Button>

                        {/* Mobile Menu Button */}
                        <Button
                            variant="ghost"
                            size="sm"
                            className="md:hidden text-slate-400 hover:text-slate-100 hover:bg-slate-800"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden px-4 bg-background">
                        <nav className="py-4 flex flex-col space-y-3">
                        <Link
                            href="#home"
                            className="hover:text-primary transition-colors py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            href="#features"
                            className="hover:text-primary transition-colors py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Features
                        </Link>
                        <Link
                            href="#pricing"
                            className="hover:text-primary transition-colors py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Pricing
                        </Link>
                        <Link
                            href="#testimonials"
                            className="hover:text-primary transition-colors py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Testimonials
                        </Link>
                        <Link
                            href="#faq"
                            className="hover:text-primary transition-colors py-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            FAQ
                        </Link>
                        <div className="pt-2">
                            <Button
                                variant="outline"
                                size="sm"
                                asChild
                                className="w-full border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                            >
                                <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
                                    Get In Touch
                                </Link>
                            </Button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}