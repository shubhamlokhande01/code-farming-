import { 
  SproutIcon, 
  WaterIcon, 
  SoilIcon, 
  AlertIcon, 
  GrowthIcon, 
  LayersIcon 
} from "@/components/icons/FarmingIcons";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: SproutIcon,
    title: "Growth Stage Detection",
    description: "Automatically calculates your crop's current stage based on plantation date and provides timely action recommendations.",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    icon: WaterIcon,
    title: "Smart Irrigation Planning",
    description: "Customized watering schedules based on soil type, crop needs, and regional climate patterns.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: SoilIcon,
    title: "Region-Specific Fertilization",
    description: "Fertilizer recommendations tailored to your soil nutrients, crop type, and local agricultural practices.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: AlertIcon,
    title: "Weather Risk Alerts",
    description: "Early warnings for drought, frost, excess rain, and heat stress with preventive measures.",
    color: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    icon: GrowthIcon,
    title: "Yield Estimation",
    description: "Get expected harvest ranges to plan your income, storage, and market timing.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: LayersIcon,
    title: "Multi-Crop Management",
    description: "Manage multiple crops with separate, non-conflicting plans for each cultivation.",
    color: "text-foreground",
    bgColor: "bg-muted",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Farm Smarter
          </h2>
          <p className="text-muted-foreground text-lg">
            Our AI analyzes your farm data and provides actionable guidance at every stage of crop growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className="group border-border/50 bg-card hover:shadow-lg hover:border-primary/20 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className={`inline-flex p-3 rounded-xl ${feature.bgColor} mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
