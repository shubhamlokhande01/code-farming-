import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CropIcon, SoilIcon, CalendarIcon } from "@/components/icons/FarmingIcons";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Slider } from "@/components/ui/slider";

const cropSchema = z.object({
  name: z.string().min(2, "Crop name must be at least 2 characters"),
  plantationDate: z.string().min(1, "Please select a plantation date"),
  soilType: z.enum(["clay", "sandy", "loamy", "silt", "peat", "chalky"]),
  nitrogen: z.coerce.number().min(0).max(300),
  phosphorus: z.coerce.number().min(0).max(200),
  potassium: z.coerce.number().min(0).max(400),
  ph: z.coerce.number().min(0).max(14),
  waterHoldingCapacity: z.enum(["low", "medium", "high"]),
});

type CropFormData = z.infer<typeof cropSchema>;

interface CropFormProps {
  onSubmit: (data: CropFormData) => void;
  onCancel?: () => void;
}

const commonCrops = [
  "Wheat", "Rice", "Corn (Maize)", "Soybean", "Cotton",
  "Tomato", "Potato", "Onion", "Cabbage", "Carrot",
  "Sugarcane", "Groundnut", "Sunflower", "Mustard", "Chickpea"
];

export function CropForm({ onSubmit, onCancel }: CropFormProps) {
  const form = useForm<CropFormData>({
    resolver: zodResolver(cropSchema),
    defaultValues: {
      name: "",
      plantationDate: "",
      soilType: "loamy",
      nitrogen: 50,
      phosphorus: 30,
      potassium: 40,
      ph: 6.5,
      waterHoldingCapacity: "medium",
    },
  });

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="font-display flex items-center gap-2">
          <CropIcon className="h-5 w-5 text-primary" />
          Add Crop
        </CardTitle>
        <CardDescription>
          Enter crop and soil details for personalized recommendations
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Crop Info Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <CropIcon className="h-4 w-4 text-primary" />
                Crop Information
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Wheat, Rice, Tomato" list="crops" {...field} />
                      </FormControl>
                      <datalist id="crops">
                        {commonCrops.map(crop => (
                          <option key={crop} value={crop} />
                        ))}
                      </datalist>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="plantationDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <CalendarIcon className="h-3.5 w-3.5 text-muted-foreground" />
                        Plantation Date
                      </FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Soil Info Section */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <SoilIcon className="h-4 w-4 text-secondary" />
                Soil Information
              </h3>

              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="soilType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Soil Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="clay">Clay</SelectItem>
                          <SelectItem value="sandy">Sandy</SelectItem>
                          <SelectItem value="loamy">Loamy</SelectItem>
                          <SelectItem value="silt">Silt</SelectItem>
                          <SelectItem value="peat">Peat</SelectItem>
                          <SelectItem value="chalky">Chalky</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="waterHoldingCapacity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Water Holding Capacity</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* NPK Sliders */}
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="nitrogen"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex justify-between">
                        <FormLabel>Nitrogen (N)</FormLabel>
                        <span className="text-sm text-muted-foreground">{field.value} kg/ha</span>
                      </div>
                      <FormControl>
                        <Slider
                          min={0}
                          max={300}
                          step={5}
                          value={[field.value]}
                          onValueChange={(vals) => field.onChange(vals[0])}
                          className="py-2"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phosphorus"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex justify-between">
                        <FormLabel>Phosphorus (P)</FormLabel>
                        <span className="text-sm text-muted-foreground">{field.value} kg/ha</span>
                      </div>
                      <FormControl>
                        <Slider
                          min={0}
                          max={200}
                          step={5}
                          value={[field.value]}
                          onValueChange={(vals) => field.onChange(vals[0])}
                          className="py-2"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="potassium"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex justify-between">
                        <FormLabel>Potassium (K)</FormLabel>
                        <span className="text-sm text-muted-foreground">{field.value} kg/ha</span>
                      </div>
                      <FormControl>
                        <Slider
                          min={0}
                          max={400}
                          step={5}
                          value={[field.value]}
                          onValueChange={(vals) => field.onChange(vals[0])}
                          className="py-2"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="ph"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex justify-between">
                        <FormLabel>Soil pH</FormLabel>
                        <span className="text-sm text-muted-foreground">{field.value.toFixed(1)}</span>
                      </div>
                      <FormControl>
                        <Slider
                          min={0}
                          max={14}
                          step={0.1}
                          value={[field.value]}
                          onValueChange={(vals) => field.onChange(vals[0])}
                          className="py-2"
                        />
                      </FormControl>
                      <FormDescription className="text-xs">
                        Acidic (0-6) • Neutral (6-7) • Alkaline (7-14)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              {onCancel && (
                <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
                  Cancel
                </Button>
              )}
              <Button type="submit" variant="hero" className="flex-1">
                Add Crop & Generate Plan
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
