import { MoveRightIcon } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="w-full bg-muted-background text-foreground py-10 md:py-40 px-4 sm:px-8 lg:px-16 text-center">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl sm:text-6xl font-extrabold mb-6">
                    Empower Your Productivity with <span className="text-primary">My App</span>
                </h1>
                <p className="text-lg sm:text-xl mb-8 text-slate-300">
                    Discover the ultimate solution to streamline your workflow and boost efficiency.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link
                        href="#get-started"
                        className="px-6 py-3 bg-primary text-white rounded-md text-md font-medium hover:bg-primary/90 transition"
                    >
                        Get Started Free <MoveRightIcon className="inline-block ml-2 h-5 w-5" />
                    </Link>
                    <Link
                        href="#learn-more"
                        className="px-6 py-3 border border-primary text-primary rounded-md text-md font-medium hover:bg-primary hover:text-white transition"
                    >
                        Learn More
                    </Link>
                </div>
                <div className="my-6">
                    <p className="text-slate-300 text-sm"><span className="text-primary">100+ </span> people already using our solution</p>
                </div>
            </div>
        </section>
    );
}