import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WaterIcon } from "@/components/icons/FarmingIcons";
import type { IrrigationPlan } from "@/types/farming";

interface IrrigationCardProps {
  plans: IrrigationPlan[];
  currentStage: string;
}

export function IrrigationCard({ plans, currentStage }: IrrigationCardProps) {
  const currentPlan = plans.find(p => p.stage === currentStage) || plans[0];

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg water-gradient">
            <WaterIcon className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display">Irrigation Schedule</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {currentPlan && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
                <p className="text-xs text-muted-foreground mb-1">Frequency</p>
                <p className="font-semibold text-foreground">{currentPlan.frequency}</p>
              </div>
              <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
                <p className="text-xs text-muted-foreground mb-1">Per Hectare</p>
                <p className="font-semibold text-foreground">{currentPlan.quantityPerHectare}</p>
              </div>
            </div>

            {currentPlan.notes.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Tips:</p>
                <ul className="space-y-1">
                  {currentPlan.notes.map((note, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-accent mt-1">•</span>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
