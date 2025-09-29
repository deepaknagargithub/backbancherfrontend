//Routing
import { useNavigate } from "react-router";

//UI Components
import { Button } from "@/components/ui/button";

export function ServerError() {
  const navigate = useNavigate();

  return (
    <div className="h-[85dvh] w-full flex flex-col items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-9xl font-bold text-primary">500</h1>
        <h2 className="text-2xl font-semibold">Server Error</h2>
        <p className="text-muted-foreground max-w-md">
          Something went wrong on our end. Please try again later.
        </p>
        <Button onClick={() => navigate("/")} className="mt-4">
          Return Home
        </Button>
      </div>
    </div>
  );
}
