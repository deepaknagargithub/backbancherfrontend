//UI Components
import { Button } from "@/components/ui/button";

export function SomethingWentWrong() {
  return (
    <div className="h-[85dvh] w-full flex flex-col items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <p className="text-muted-foreground max-w-md">
          Something went wrong on our end.
        </p>
        <p className="text-muted-foreground max-w-md">
          Please try again later.
        </p>
        <Button onClick={() => window.location.reload()} className="mt-4">
          Refresh Page
        </Button>
      </div>
    </div>
  );
}
