import Image from "next/image";
import { Card } from "./ui/card";
import { FaStar } from "react-icons/fa";

export default function TestimonialsSection() {
    const testimonials = [
        {
            name: "Alice Johnson",
            role: "CEO, TechCorp",
            photo: "https://randomuser.me/api/portraits/women/56.jpg",
            feedback: "This service transformed our business. The team is incredibly supportive and the features are top-notch!"
        },
        {
            name: "Mark Smith",
            role: "Freelancer",
            photo: "https://randomuser.me/api/portraits/men/16.jpg",
            feedback: "As a freelancer, I found this tool essential for managing my projects and clients. Highly recommended!"
        },
        {
            name: "Sophie Lee",
            role: "Marketing Manager, AdWorks",
            photo: "https://randomuser.me/api/portraits/women/31.jpg",
            feedback: "The analytics and reporting features have given us deep insights into our campaigns. Fantastic product!"
        }
    ];

    return (
        <section id="testimonials" className="w-full bg-background text-foreground py-20 px-4 sm:px-8 text-center">
            <div className="mx-auto max-w-9xl px-10 md:px-30">
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
                    What Our Users Say
                </h2>
                <p className="text-lg sm:text-xl mb-12 text-slate-300">
                    Hear from some of our satisfied users who have transformed their workflow with our solution.
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="bg-zinc-700 border-gray-600 p-6 rounded-lg shadow-lg flex flex-col">
                            <div className="flex gap-2">
                                {
                                    [...Array(5)].map((_, i) => (
                                        <FaStar key={i} className="h-5 w-5 text-primary" />
                                    ))
                                }
                            </div>
                            <p className="text-slate-300 italic text-start">&quot;{testimonial.feedback}&quot;</p>
                            <div className="flex mb-4 mt-auto">
                                <Image
                                    src={testimonial.photo}
                                    alt={testimonial.name}
                                    width={46}
                                    height={46}
                                    className="w-15 h-15 rounded-full mb-4 object-cover"
                                    loading="lazy"
                                />
                                <div className="flex flex-col ml-4 text-start text-white">
                                    <h3 className="text-xl font-semibold">{testimonial.name}</h3>
                                    <p className="text-sm text-slate-200 mb-4">{testimonial.role}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}