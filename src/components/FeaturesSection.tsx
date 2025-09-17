import { SearchIcon } from "lucide-react";
import { Card } from "./ui/card";
import { ReactNode } from "react";

export default function FeaturesSection() {

    const features = [
        {
            icon: <SearchIcon className="h-6 w-6 text-primary" />,
            title: "Feature One",
            description: "Description of feature one that highlights its benefits and uses."
        },
        {
            icon: <SearchIcon className="h-6 w-6 text-primary" />,
            title: "Feature Two",
            description: "Description of feature two that highlights its benefits and uses."
        },
        {
            icon: <SearchIcon className="h-6 w-6 text-primary" />,
            title: "Feature Three",
            description: "Description of feature three that highlights its benefits and uses."
        },
        {
            icon: <SearchIcon className="h-6 w-6 text-primary" />,
            title: "Feature Four",
            description: "Description of feature four that highlights its benefits and uses."
        },
        {
            icon: <SearchIcon className="h-6 w-6 text-primary" />,
            title: "Feature Five",
            description: "Description of feature five that highlights its benefits and uses."
        },
        {
            icon: <SearchIcon className="h-6 w-6 text-primary" />,
            title: "Feature Six",
            description: "Description of feature six that highlights its benefits and uses."
        }
    ];

    const renderCard = (icon: ReactNode, title: string, description: string) => {
        return (
            <Card className="p-6 gap-2 bg-muted text-white text-start border border-transparent shadow-md hover:border-primary transition duration-300 ease-in-out">
                <div className="p-3 mb-2 w-fit bg-primary/20 rounded-lg">
                    {icon}
                </div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-slate-300">{description}</p>
            </Card>
        )
    }

    return (
        <section id="features" className="w-full bg-background text-foreground py-20 px-4 sm:px-8 text-center">
            <div className="mx-auto">
                <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
                    Features
                </h2>
                <p className="text-lg sm:text-xl mb-8 text-slate-300">
                    Explore the powerful <span className="text-primary font-bold">features</span> that make our app the perfect choice for boosting your productivity.
                </p>
                <div className="px-10 lg:px-30 grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="w-full">
                            {renderCard(feature.icon, feature.title, feature.description)}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}