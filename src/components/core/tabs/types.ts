interface TabHeader {
  value: string;
  title: string;
}

interface TabContent {
  value: string;
  content: React.ReactNode;
}

export interface GlobalTabsProps {
  defaultTab?: string;
  headerWidth?: string;
  selectedTab?: string;
  setSelectedTab?: (val: string) => void;
  tabsHeader: TabHeader[];
  tabsContent: TabContent[];
}
