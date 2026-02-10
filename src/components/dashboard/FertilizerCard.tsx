import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SoilIcon } from "@/components/icons/FarmingIcons";
import type { FertilizerPlan } from "@/types/farming";

interface FertilizerCardProps {
  plans: FertilizerPlan[];
  currentStage: string;
}

export function FertilizerCard({ plans, currentStage }: FertilizerCardProps) {
  const currentPlan = plans.find(p => p.stage === currentStage) || plans[0];

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg earth-gradient">
            <SoilIcon className="h-4 w-4 text-secondary-foreground" />
          </div>
          <span className="font-display">Fertilizer Plan</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {currentPlan && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-secondary/10 border border-secondary/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">
                  {currentPlan.fertilizerType}
                </span>
                <span className="text-xs px-2 py-1 rounded-full bg-secondary/20 text-secondary font-medium">
                  {currentPlan.timing}
                </span>
              </div>
              <p className="text-lg font-bold text-foreground mb-1">
                {currentPlan.quantity}
              </p>
              <p className="text-sm text-muted-foreground">
                {currentPlan.applicationMethod}
              </p>
            </div>

            <div className="text-xs text-muted-foreground">
              <p>Next fertilizer stages:</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {plans.slice(0, 3).map((plan, index) => (
                  <span
                    key={index}
                    className={`px-2 py-1 rounded-full ${
                      plan.stage === currentStage
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {plan.stage}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
