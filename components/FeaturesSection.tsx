import { cn } from "@/lib/utils";
import {
  ShieldCheck,
  Zap,
  Clock,
  Wrench,
  Star,
  Award,
  Truck,
  Headset,
} from "lucide-react";

const features = [
  {
    title: "OEM Quality Parts",
    description: "Genuine components sourced directly from manufacturers with full warranty.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
  {
    title: "Same-Day Service",
    description: "Most repairs completed in under an hour. Walk in or book ahead.",
    icon: <Zap className="h-6 w-6" />,
  },
  {
    title: "45 Min Average",
    description: "Fast turnaround without cutting corners. Your time matters.",
    icon: <Clock className="h-6 w-6" />,
  },
  {
    title: "Certified Technicians",
    description: "Apple & Samsung trained experts with microsoldering certification.",
    icon: <Wrench className="h-6 w-6" />,
  },
  {
    title: "12-Month Warranty",
    description: "Full coverage on parts and labor. If it fails, we fix it free.",
    icon: <Award className="h-6 w-6" />,
  },
  {
    title: "5-Star Reviews",
    description: "Trusted by thousands. 4.9/5 average rating across all locations.",
    icon: <Star className="h-6 w-6" />,
  },
  {
    title: "Free Diagnostics",
    description: "No-obligation 15-point inspection. You approve before we start.",
    icon: <Truck className="h-6 w-6" />,
  },
  {
    title: "Lifetime Support",
    description: "Questions after repair? We're here for the life of your device.",
    icon: <Headset className="h-6 w-6" />,
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Why Choose <span className="bg-gradient-to-r from-primary via-sky-400 to-primary bg-clip-text text-transparent"> Izzy IFix Tech</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Every repair backed by expertise, genuine parts, and a promise to make it right.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10">
          {features.map((feature, index) => (
            <Feature key={feature.title} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature border-slate-200",
        (index === 0 || index === 4) && "lg:border-l border-slate-200",
        index < 4 && "lg:border-b border-slate-200"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-primary/5 to-transparent pointer-events-none rounded-xl" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-primary/5 to-transparent pointer-events-none rounded-xl" />
      )}
      <div className="mb-4 relative z-10 px-6 text-primary">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          {icon}
        </div>
      </div>
      <div className="text-lg font-semibold mb-2 relative z-10 px-6">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-slate-200 group-hover/feature:bg-primary transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-1 transition duration-200 inline-block text-slate-900">
          {title}
        </span>
      </div>
      <p className="text-sm text-slate-600 max-w-xs relative z-10 px-6">
        {description}
      </p>
    </div>
  );
};
