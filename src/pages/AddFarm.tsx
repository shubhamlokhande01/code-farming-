import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { FarmSetupForm } from "@/components/forms/FarmSetupForm";
import { CropForm } from "@/components/forms/CropForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Step = "farm" | "crop" | "complete";

export default function AddFarm() {
  const [step, setStep] = useState<Step>("farm");
  const [farmData, setFarmData] = useState<any>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleFarmSubmit = (data: any) => {
    setFarmData(data);
    setStep("crop");
    toast({
      title: "Farm details saved!",
      description: "Now add your crop information.",
    });
  };

  const handleCropSubmit = (data: any) => {
    console.log("Farm:", farmData, "Crop:", data);
    setStep("complete");
    toast({
      title: "Crop added successfully!",
      description: "Your personalized farming plan is being generated.",
    });
    // In real app, this would call AI to generate the plan
    setTimeout(() => {
      navigate("/dashboard");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        {/* Progress Steps */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex items-center justify-center gap-4">
            {["Farm Setup", "Add Crop", "Get Plan"].map((label, index) => {
              const stepMap: Step[] = ["farm", "crop", "complete"];
              const currentIndex = stepMap.indexOf(step);
              const isActive = index <= currentIndex;
              const isCurrent = index === currentIndex;

              return (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-all ${
                      isActive
                        ? "hero-gradient text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    } ${isCurrent ? "ring-2 ring-primary ring-offset-2" : ""}`}
                  >
                    {index < currentIndex ? <Check className="h-4 w-4" /> : index + 1}
                  </div>
                  <span className={`text-sm ${isActive ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                    {label}
                  </span>
                  {index < 2 && (
                    <div className={`w-12 h-0.5 ${index < currentIndex ? "bg-primary" : "bg-muted"}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="flex justify-center">
          {step === "farm" && (
            <FarmSetupForm onSubmit={handleFarmSubmit} />
          )}

          {step === "crop" && (
            <div className="w-full max-w-2xl space-y-4">
              <Button
                variant="ghost"
                onClick={() => setStep("farm")}
                className="mb-2"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Farm Details
              </Button>
              <CropForm onSubmit={handleCropSubmit} />
            </div>
          )}

          {step === "complete" && (
            <Card className="w-full max-w-md text-center">
              <CardContent className="pt-8 pb-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full hero-gradient mx-auto mb-4 animate-scale-in">
                  <Check className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  All Set!
                </h2>
                <p className="text-muted-foreground mb-4">
                  Generating your personalized farming plan...
                </p>
                <div className="flex justify-center">
                  <div className="h-1 w-32 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-full growth-gradient animate-grow origin-left" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
