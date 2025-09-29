//Routing
import { useNavigate } from "react-router";

//Routing
import { Button } from "@/components/ui/button";

export function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="h-[85dvh] w-full flex flex-col items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <h1 className="text-9xl font-bold text-primary">401</h1>
        <h2 className="text-2xl font-semibold">Unauthorized</h2>
        <p className="text-muted-foreground max-w-md">
          Please sign in to access this resource.
        </p>
        <Button onClick={() => navigate("/login")} className="mt-4">
          Sign In
        </Button>
      </div>
    </div>
  );
}
