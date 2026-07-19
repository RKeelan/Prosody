/**
 * One activity's screen. For now, every activity is a placeholder naming
 * itself. Each activity's real UI will replace this component's body, one
 * activity at a time, without touching how it is reached (the nav and the
 * fragment routing in `App.tsx`).
 */

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ActivityInfo } from "@/lib/activityInfo";

interface ActivityScreenProps {
  info: ActivityInfo;
}

export function ActivityScreen({ info }: ActivityScreenProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Activity {info.number}: {info.title}
        </CardTitle>
        <CardDescription>This activity isn't available yet.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm">Select another activity from the nav above.</p>
      </CardContent>
    </Card>
  );
}
