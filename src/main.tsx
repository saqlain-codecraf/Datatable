import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ConfigProvider } from 'antd'
import { componentsTheme } from './Services/Theme.service.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider
      theme={{
        token:{
          colorPrimary:'#006837'
        },
        components:componentsTheme
      }}
    >
      <App />
    </ConfigProvider>
  </StrictMode>,
)
