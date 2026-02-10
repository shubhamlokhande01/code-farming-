import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SproutIcon, LeafIcon, SunIcon, CropIcon } from "@/components/icons/FarmingIcons";
import type { CropStage, CropStageType } from "@/types/farming";

const stageConfig: Record<CropStageType, { icon: typeof SproutIcon; label: string; color: string }> = {
  germination: { icon: SproutIcon, label: "Germination", color: "text-green-600" },
  seedling: { icon: SproutIcon, label: "Seedling", color: "text-green-500" },
  vegetative: { icon: LeafIcon, label: "Vegetative", color: "text-success" },
  flowering: { icon: SunIcon, label: "Flowering", color: "text-warning" },
  fruiting: { icon: CropIcon, label: "Fruiting", color: "text-secondary" },
  maturity: { icon: CropIcon, label: "Maturity", color: "text-primary" },
  harvest: { icon: CropIcon, label: "Harvest Ready", color: "text-success" },
};

interface GrowthStageCardProps {
  cropName: string;
  stage: CropStage;
  plantationDate: Date;
}

export function GrowthStageCard({ cropName, stage, plantationDate }: GrowthStageCardProps) {
  const config = stageConfig[stage.type];
  const Icon = config.icon;

  return (
    <Card className="overflow-hidden">
      <div className="h-2 growth-gradient" />
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between">
          <span className="font-display text-lg">{cropName}</span>
          <span className={`text-sm font-medium ${config.color}`}>
            {config.label}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
            <Icon className={`h-7 w-7 ${config.color}`} />
          </div>
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-1">
              Planted: {plantationDate.toLocaleDateString()}
            </p>
            <p className="text-sm font-medium text-foreground">
              {stage.daysRemaining} days until next stage
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Stage Progress</span>
            <span className="font-medium text-foreground">{stage.progress}%</span>
          </div>
          <Progress value={stage.progress} className="h-2" />
        </div>
      </CardContent>
    </Card>
  );
}
