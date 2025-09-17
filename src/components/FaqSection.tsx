import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export default function FaqSection() {
    const faqs = [
        {
            question: "What is the purpose of this app?",
            answer: "This app is designed to help users manage their tasks efficiently and boost productivity."
        },
        {
            question: "How do I create an account?",
            answer: "You can create an account by clicking on the 'Sign Up' button on the top right corner and filling out the registration form."
        },
        {
            question: "Is there a mobile version of the app?",
            answer: "Yes, our app is fully responsive and works seamlessly on both iOS and Android devices."
        },
        {
            question: "What features are included in the free plan?",
            answer: "The free plan includes basic task management features, limited storage, and access to community support."
        },
        {
            question: "How can I upgrade to a premium plan?",
            answer: "You can upgrade to a premium plan by navigating to the 'Pricing' section and selecting the plan that best suits your needs."
        },
        {
            question: "What payment methods do you accept?",
            answer: "We accept all major credit cards, PayPal, and bank transfers for premium subscriptions."
        }
    ];

    return (
        <section id="faq" className="w-full bg-background text-foreground py-20 px-4 sm:px-8 text-center">
            <div className="mx-auto max-w-4xl">
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
                    Frequently Asked Questions
                </h2>
                <p className="text-lg sm:text-xl mb-8 text-slate-300">
                    Here are some of the most common questions we receive from our users. If you have any other questions, feel free to <a href="#contact" className="text-primary font-bold">get in touch</a>.
                </p>
                <div className="space-y-6 text-left">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="bg-zinc-700 p-6 w-full text-left hover:text-primary transition duration-200 ease-in-out">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="bg-zinc-700 p-6 w-full text-left text-slate-300">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}