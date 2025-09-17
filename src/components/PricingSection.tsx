import { Button } from "./ui/button";
import { Card, CardDescription, CardFooter, CardTitle } from "./ui/card";
import cn from "classnames";

export default function PricingSection() {
    const prices = [
        {
            plan: "Basic",
            description: "Essential features to get you started",
            price: "$10",
            features: ["2 team members", "20GB cloud storage", "Basic support", "1 project"]
        },
        {
            plan: "Pro",
            description: "Advanced features for growing teams",
            price: "$30",
            features: ["10 team members", "100GB cloud storage", "Priority support", "5 projects", "Analytics", "Integrations"]
        },
        {
            plan: "Enterprise",
            description: "Custom solutions for large organizations",
            price: "$60",
            features: ["Unlimited team members", "1TB cloud storage", "Dedicated support", "Unlimited projects", "Advanced analytics", "Custom integrations", "Onboarding assistance"]
        }
    ]

    return (
        <section id="pricing" className="w-full bg-muted text-foreground py-20 px-4 sm:px-8 text-center">
            <div className="mx-auto px-10 md:px-30">
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
                    Pricing Plans
                </h2>
                <p className="text-lg sm:text-xl mb-8 text-slate-300">
                    Choose the plan that best fits your needs. No hidden fees, cancel anytime.
                </p>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-10">
                    {
                        prices.map((plan, index) => (
                            <Card
                                key={index}
                                className={cn("relative min-h-[600px] border border-gray-600 rounded-lg p-6 text-white text-start hover:scale-105 transition duration-300 ease-in-out gap-2", {
                                    "bg-primary/20": plan.plan === "Pro",
                                    "text-white": plan.plan === "Pro",
                                    "bg-zinc-700": plan.plan !== "Pro",
                                    "border-primary bg-linear-to-b from-primary/50 from-30% to-black to-90%": plan.plan === "Pro",
                                })}
                            >
                                {
                                    plan.plan === "Pro" && (
                                        <div className="absolute z-20 -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                                            Most Popular
                                        </div>
                                    )
                                }
                                <CardTitle className="text-2xl font-semibold">{plan.plan}</CardTitle>
                                <CardDescription className="mb-4 text-slate-300 mb-4">{plan.description}</CardDescription>
                                <p className="text-4xl font-bold mb-4">{plan.price}<span className="text-lg font-normal">/month</span></p>
                                <ul className="text-left mb-6 space-y-4">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx}>✔ {feature}</li>
                                    ))}
                                </ul>
                                <CardFooter className="mt-auto w-full">
                                    <Button
                                        variant={plan.plan === "Pro" ? "default" : "outline"}
                                        size="lg"
                                        className={cn("w-full mt-4 border-primary text-white hover:bg-primary hover:text-white bg-transparent cursor-pointer", {
                                            "bg-primary/80": plan.plan === "Pro",
                                            "bg-primary/10": plan.plan != "Pro",
                                        })}
                                    >
                                        {plan.plan === "Enterprise" ? "Contact Sales" : `Choose ${plan.plan}`}
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))
                    }
                </div>
            </div>
        </section>
    );
}