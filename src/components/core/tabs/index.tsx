import { useState } from "react";

//Icons
import { ChevronDown } from "lucide-react";

// UI Components
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Types
import { GlobalTabsProps } from "./types";

const GlobalTabs = ({
  defaultTab,
  headerWidth,
  selectedTab,
  setSelectedTab,
  tabsHeader,
  tabsContent,
}: GlobalTabsProps) => {
  const [localTab, setLocalTab] = useState(defaultTab || tabsHeader[0].value);

  const isControlled =
    selectedTab !== undefined && setSelectedTab !== undefined;
  const currentTab = isControlled ? selectedTab : localTab;
  const onTabChange = isControlled ? setSelectedTab : setLocalTab;

  return (
    <Tabs value={currentTab} onValueChange={onTabChange} className="w-full">
      {/* Desktop Tabs */}
      <TabsList
        className={`${headerWidth} lg:w-full h-auto flex flex-wrap p-1 bg-white border-1 border-gray-200 mb-3 lg:hidden`}
      >
        {tabsHeader.map((tab, index) => (
          <TabsTrigger
            key={index}
            value={tab.value}
            className="w-full h-10  px-7 md:px-2 py-5 md:py-3 cursor-pointer md:text-xs text-gray-600 data-[state=active]:bg-primary data-[state=active]:text-white"
          >
            {tab.title}
          </TabsTrigger>
        ))}
      </TabsList>

      {/* Mobile Select Dropdown (visible below sm) */}
      <div className="hidden lg:block">
        <Select value={currentTab} onValueChange={onTabChange}>
          <SelectTrigger className="w-full bg-primary text-white border-0 outline-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 relative [&>svg]:hidden py-5">
            <SelectValue />
            <span className="absolute right-3 top-1/2 -translate-y-1/2">
              <ChevronDown className="h-4 w-4 text-white" />
            </span>
          </SelectTrigger>
          <SelectContent>
            {tabsHeader.map((tab) => (
              <SelectItem key={tab.value} value={tab.value}>
                {tab.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Tab Content */}
      {tabsContent.map((tab, index) => (
        <TabsContent key={index} value={tab.value} className="w-full p-0">
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default GlobalTabs;
