//Routing
import { useNavigate } from "react-router";

//UI Components
import { Button } from "@/components/ui/button";

export function Forbidden() {
  const navigate = useNavigate();

  return (
    <div className="h-[85dvh] w-full flex flex-col items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-9xl font-bold text-primary">403</h1>
        {/* Error code */}
        <h2 className="text-2xl font-semibold">Access Forbidden</h2>
        {/* Title */}
        <p className="text-muted-foreground max-w-md">
          You don't have permission to access this resource.
        </p>
        {/* Message */}
        <Button onClick={() => navigate("/")} className="mt-4">
          Return Home {/* Navigation button */}
        </Button>
      </div>
    </div>
  );
}
