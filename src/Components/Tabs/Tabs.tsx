import type { ReactNode } from "react";
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import './Tabs.css'; // Assuming you have a CSS file for custom styles


export type AppTabItem = {
  key: string;
  label: string | ReactNode;
  icon?: ReactNode;
  content?: ReactNode; // Tab content
  disabled?: boolean;
};



type AppTabsProps = {
  tabs: AppTabItem[];
  activeKey?: string;
  onChange?: (key: string) => void;
  destroyInactiveTabPane?: boolean;
};

export const AppTabs = ({
  tabs,
  activeKey,
  onChange,
}: AppTabsProps) => {
  const items: TabsProps['items'] = tabs.map((tab) => ({
    key: tab.key,
    label: (
      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {tab.icon}
        {tab.label}
      </span>
    ),
    children: tab.content,
    disabled: tab.disabled,
  }));

  return (
    <Tabs
      items={items}
      activeKey={activeKey}
      onChange={onChange}
      className="custom-tabs"
      
    />
  );
};
