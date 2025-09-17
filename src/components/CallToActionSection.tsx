import Image from "next/image";
import { Card } from "./ui/card";
import Link from "next/link";

export default function CallToActionSection() {
    return (
        <section className="w-full bg-muted text-white py-12 px-6 text-center">
            <Card className="max-w-5xl mx-auto p-8 bg-primary/40 shadow-lg border-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col items-center md:items-start justify-center">
                        <h2 className="text-3xl font-bold mb-4 text-white">Ready to Get Started?</h2>
                        <p className="mb-6 text-lg text-start text-gray-300">
                            Join thousands of satisfied users who are transforming their workflow with our solution.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
                            <Link
                                href="#get-started"
                                className="px-6 py-3 bg-primary text-white rounded-md text-md font-medium hover:bg-primary/90 transition"
                            >
                                Get Started
                            </Link>
                            <Link
                                href="#learn-more"
                                className="px-6 py-3 bg-background text-white rounded-md text-md font-medium hover:bg-primary transition"
                            >
                                Learn More
                            </Link>
                        </div>
                    </div>
                    <Image
                        src={"https://images.pexels.com/photos/3184416/pexels-photo-3184416.jpeg"}
                        alt="Call to Action"
                        width={800}
                        height={400}
                        className="w-full h-auto rounded-lg mb-6"
                    />
                </div>
            </Card>
        </section>
    );
}