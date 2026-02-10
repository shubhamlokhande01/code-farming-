import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { GrowthStageCard } from "@/components/dashboard/GrowthStageCard";
import { IrrigationCard } from "@/components/dashboard/IrrigationCard";
import { FertilizerCard } from "@/components/dashboard/FertilizerCard";
import { WeatherAlertCard } from "@/components/dashboard/WeatherAlertCard";
import { YieldEstimateCard } from "@/components/dashboard/YieldEstimateCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CropIcon, LocationIcon, GaugeIcon, LeafIcon } from "@/components/icons/FarmingIcons";
import { mockFarm, mockWheatManagementPlan } from "@/data/mockData";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

export default function Dashboard() {
  const [selectedCropId, setSelectedCropId] = useState(mockFarm.crops[0]?.id);
  const selectedCrop = mockFarm.crops.find(c => c.id === selectedCropId);
  const plan = selectedCrop?.managementPlan || mockWheatManagementPlan;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        {/* Farm Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              {mockFarm.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <LocationIcon className="h-4 w-4" />
                {mockFarm.location.address}
              </span>
              <span className="flex items-center gap-1.5">
                <GaugeIcon className="h-4 w-4" />
                {mockFarm.size} {mockFarm.sizeUnit}
              </span>
              <span className="flex items-center gap-1.5">
                <LeafIcon className="h-4 w-4" />
                {mockFarm.crops.length} crops
              </span>
            </div>
          </div>
          <Link to="/add-farm">
            <Button variant="hero">
              <Plus className="h-4 w-4" />
              Add Crop
            </Button>
          </Link>
        </div>

        {/* Crop Selector Tabs */}
        <Tabs value={selectedCropId} onValueChange={setSelectedCropId} className="space-y-6">
          <TabsList className="bg-muted/50 p-1">
            {mockFarm.crops.map((crop) => (
              <TabsTrigger
                key={crop.id}
                value={crop.id}
                className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <CropIcon className="h-4 w-4" />
                {crop.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {mockFarm.crops.map((crop) => (
            <TabsContent key={crop.id} value={crop.id} className="space-y-6 animate-fade-in">
              {/* Growth Stage Overview */}
              {crop.currentStage && (
                <GrowthStageCard
                  cropName={crop.name}
                  stage={crop.currentStage}
                  plantationDate={crop.plantationDate}
                />
              )}

              {/* Main Grid */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Irrigation */}
                {plan.irrigationPlans && (
                  <IrrigationCard
                    plans={plan.irrigationPlans}
                    currentStage={crop.currentStage?.type || "vegetative"}
                  />
                )}

                {/* Fertilizer */}
                {plan.fertilizerPlans && (
                  <FertilizerCard
                    plans={plan.fertilizerPlans}
                    currentStage={crop.currentStage?.type || "vegetative"}
                  />
                )}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Weather Alerts */}
                <WeatherAlertCard alerts={plan.weatherAlerts || []} />

                {/* Yield Estimate */}
                {plan.expectedYield && (
                  <YieldEstimateCard
                    cropName={crop.name}
                    min={plan.expectedYield.min}
                    max={plan.expectedYield.max}
                    unit={plan.expectedYield.unit}
                    farmSize={mockFarm.size}
                    sizeUnit={mockFarm.sizeUnit}
                  />
                )}
              </div>

              {/* General Recommendations */}
              {plan.generalRecommendations && plan.generalRecommendations.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="font-display flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                        <LeafIcon className="h-4 w-4 text-primary" />
                      </div>
                      General Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {plan.generalRecommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <span className="text-primary font-bold mt-0.5">✓</span>
                          <span className="text-foreground">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}
