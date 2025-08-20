// components/AppMenu.tsx
import { Menu } from 'antd';
import { type MenuProps } from 'antd';
import { useState, type ReactNode,  } from 'react';


export type AppMenuItem = {
  key: string;
  label: string | ReactNode;
  icon?: ReactNode;
  type?: 'item' | 'label'; // app-specific
  children?: AppMenuItem[];
  nested?:{key:string,component:ReactNode}[]
};

type AppMenuProps = {
  items: AppMenuItem[];
  defaultSelectedKey?: string;
  onSelect?: (key: string) => void;
};



export const AppMenu = ({ items, defaultSelectedKey, onSelect }: AppMenuProps) => {
  const [selectedKey, setSelectedKey] = useState(defaultSelectedKey ?? '');

  const handleClick: MenuProps['onClick'] = (e) => {
    setSelectedKey(e.key);
    onSelect?.(e.key);
  };

  const mapToAntdItems = (items: AppMenuItem[]): MenuProps['items'] =>
    items.map((item) => {
      if (item.type === 'label') {
        return {
          key: item.key,
          disabled: true,
          label: (
            <div
              style={{
                padding: '8px 0px',
                fontWeight: 500,
                color: '#999',
                cursor: 'default',
              }}
            >
              {item.label}
            </div>
          ),
        };
      }

      return {
        key: item.key,
        label: item.label,
        icon: item.icon,
        children: item.children ? mapToAntdItems(item.children) : undefined,
      };
    });

  return (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      onClick={handleClick}
      items={mapToAntdItems(items)}
      style={{ height: 'auto', borderRight: 0,marginTop:'12px' }}
    />
  );
};

