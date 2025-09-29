//Icons
import { ChevronDown, Languages } from "lucide-react";

//UI Components
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//Types
interface LanguageOption {
  label: string;
  value: string;
}

//Languages
const languages: LanguageOption[] = [
  { label: "English", value: "english" },
  // { label: "Chinese", value: "chinese" },
  // { label: "Hindi", value: "hindi" },
];

const Language = () => {
  const handleLanguageChange = (value: string) => {
    console.log("Selected:", value);
  };

  return (
    <Select defaultValue="english" onValueChange={handleLanguageChange}>
      <SelectTrigger className="border-0 outline-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 pr-8 relative [&>svg]:hidden">
        <SelectValue />
        <span className="absolute right-2 top-1/2 -translate-y-1/2">
          <ChevronDown className="h-4 w-4 text-white" />
        </span>
      </SelectTrigger>

      <SelectContent
        avoidCollisions={false}
        position="popper"
        className="relative top-[1dvh]"
      >
        {languages.map((lang) => (
          <SelectItem key={lang.value} value={lang.value}>
            <div className="flex justify-between items-center gap-1.5">
              <Languages className="text-md" />
              <p>{lang.label}</p>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default Language;
