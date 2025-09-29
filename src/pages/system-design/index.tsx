//UI Components
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

//Icons
import { HomeIcon } from "lucide-react";

export default function SystemDesign() {
  return (
    <div>
      <h1 className="text-2xl font-bold">SystemDesign</h1>
      <div className="flex flex-col gap-1 border-b border-border pb-4 mt-4 ">
        <h1 className="text-xl font-bold">Buttons</h1>
        <div className="flex gap-2 m-2 ">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="secondary" disabled>
            Disabled
          </Button>
        </div>
        <div className="flex gap-2 m-2 ">
          <Button>Default</Button>
          <Button size="sm">Secondary</Button>
          <Button size="icon">
            <HomeIcon /> {/* Icon button */}
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2 m-2 ">
        <h1 className="text-xl font-bold">Typography</h1>
        {[
          "h1",
          "h2",
          "h3",
          "h4",
          "h5",
          "h6",
          "subtitle1",
          "subtitle2",
          "body1",
          "body2",
          "caption",
          "overline",
        ].map((variant) => (
          <Typography variant={variant as any} key={variant}>
            {variant}-- The quick brown fox jumps over the lazy dog
          </Typography>
        ))}
        {/* Render typography variants */}
      </div>
    </div>
  );
}
