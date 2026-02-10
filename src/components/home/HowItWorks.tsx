import { LocationIcon, SoilIcon, CropIcon, GrowthIcon } from "@/components/icons/FarmingIcons";

const steps = [
  {
    number: "01",
    icon: LocationIcon,
    title: "Set Up Your Farm",
    description: "Enter your farm location, size, and irrigation method. We'll automatically detect your region's climate patterns.",
  },
  {
    number: "02",
    icon: SoilIcon,
    title: "Add Soil Data",
    description: "Input your soil type, NPK ratios, pH level, and water-holding capacity for accurate recommendations.",
  },
  {
    number: "03",
    icon: CropIcon,
    title: "Select Your Crops",
    description: "Add crops with their plantation dates. We'll calculate the current growth stage automatically.",
  },
  {
    number: "04",
    icon: GrowthIcon,
    title: "Get Your Plan",
    description: "Receive a complete management plan with irrigation schedules, fertilizer timing, and weather alerts.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Four simple steps to get personalized farming guidance
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent hidden lg:block" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div 
                key={step.number}
                className="relative text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step Number Circle */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="absolute inset-0 hero-gradient rounded-full opacity-20 blur-xl" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full hero-gradient shadow-lg">
                    <step.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-card border-2 border-primary text-xs font-bold text-primary">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
