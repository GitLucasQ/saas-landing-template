import Link from "next/link"
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="w-full bg-background text-foreground py-6 px-4 sm:px-40 text-center sm:text-left">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-4">
                <div>
                    <h3 className="text-lg font-semibold mb-2">Site</h3>
                    <ul className="space-y-1 text-sm text-slate-400">
                        <li>
                            <Link href="/" className="hover:text-primary">Home</Link>
                        </li>
                        <li>
                            <Link href="#features" className="hover:text-primary">Features</Link>
                        </li>
                        <li>
                            <Link href="#pricing" className="hover:text-primary">Pricing</Link>
                        </li>
                        <li>
                            <Link href="#faq" className="hover:text-primary">FAQ</Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-2">Contact</h3>
                    <ul className="space-y-1 text-sm text-slate-400">
                        <li>
                            <Link href="mailto:example@mail.com" className="hover:text-primary">
                                Email us
                            </Link>
                        </li>
                        <li>
                            <Link href="tel:+1234567890" className="hover:text-primary">
                                Call us
                            </Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:text-primary">
                                Contact form
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
                    <div className="flex items-center justify-center sm:justify-start gap-2 text-slate-400 mb-2">
                        <Link href="https://twitter.com" className="hover:text-primary" target="_blank" rel="noopener noreferrer">
                            <FaTwitter className="inline mr-2" />
                        </Link>
                        <Link href="https://linkedin.com" className="hover:text-primary" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin className="inline mr-2" />
                        </Link>
                        <Link href="https://github.com" className="hover:text-primary" target="_blank" rel="noopener noreferrer">
                            <FaGithub className="inline mr-2" />
                        </Link>
                    </div>
                </div>
            </div>
            <div className="mx-auto px-10 md:px-30 mt-10 text-center">
                <p className="text-sm sm:text-base text-slate-400">
                    &copy; {new Date().getFullYear()} Your Company. All rights reserved.
                </p>
            </div>
        </footer>
    );
}