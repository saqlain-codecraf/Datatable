import type { ThemeConfig } from 'antd/es/config-provider/context';


export const componentsTheme:ThemeConfig['components'] = {
    Button:{
      borderRadius:8,
      controlHeight:32,
      textHoverBg:'none',
      
    },
    Input:{
        controlHeight:32,
        borderRadius:6,
        fontSize:12,
    },
    Select:{
        controlHeight:32,
        borderRadius:6,
        
    },
}