import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertIcon, SuccessIcon } from "@/components/icons/FarmingIcons";
import type { WeatherAlert } from "@/types/farming";

interface WeatherAlertCardProps {
  alerts: WeatherAlert[];
}

const severityStyles = {
  low: "bg-muted border-muted-foreground/20",
  medium: "bg-warning/10 border-warning/30",
  high: "bg-destructive/10 border-destructive/30",
};

const severityTextStyles = {
  low: "text-muted-foreground",
  medium: "text-warning",
  high: "text-destructive",
};

export function WeatherAlertCard({ alerts }: WeatherAlertCardProps) {
  if (alerts.length === 0) {
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/20">
              <SuccessIcon className="h-4 w-4 text-success" />
            </div>
            <span className="font-display">Weather Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 p-4 rounded-lg bg-success/10 border border-success/20">
            <SuccessIcon className="h-5 w-5 text-success" />
            <div>
              <p className="font-medium text-foreground">All Clear</p>
              <p className="text-sm text-muted-foreground">
                No weather risks detected for your region
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning/20">
            <AlertIcon className="h-4 w-4 text-warning" />
          </div>
          <span className="font-display">Weather Alerts</span>
          <span className="ml-auto text-xs px-2 py-1 rounded-full bg-warning/20 text-warning font-medium">
            {alerts.length} alert{alerts.length > 1 ? 's' : ''}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border ${severityStyles[alert.severity]}`}
          >
            <div className="flex items-start gap-3">
              <AlertIcon className={`h-5 w-5 mt-0.5 ${severityTextStyles[alert.severity]}`} />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-sm font-medium capitalize ${severityTextStyles[alert.severity]}`}>
                    {alert.type}
                  </span>
                  <span className={`text-xs px-1.5 py-0.5 rounded capitalize ${severityTextStyles[alert.severity]}`}>
                    {alert.severity}
                  </span>
                </div>
                <p className="text-sm text-foreground mb-2">{alert.message}</p>
                {alert.preventiveMeasures.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">Preventive Measures:</p>
                    <ul className="space-y-0.5">
                      {alert.preventiveMeasures.map((measure, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                          <span className="text-primary">→</span>
                          {measure}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
