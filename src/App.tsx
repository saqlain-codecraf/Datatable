import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { Login } from './Modules/Login/Login'
import { ForgotPassword } from './Modules/ForgotPassword/ForgotPassword'
import { Button, Layout, } from 'antd';
import { RiMenuFold3Fill, RiMenuFold4Fill, } from 'react-icons/ri';
import { useState } from 'react';
import { PageLayout } from './Components/PageLayout';
import { Navbar } from './Components/Navbar';
import { Sidebar,  } from './Components/Sidebar';
import { routes, type RouteType } from './Routes/Routes';






function App() {
  const [collapsed, setCollapsed] = useState(false);
  const isLogedIn = true
  const { Header, } = Layout;

  return (
    <BrowserRouter>
      {
        !isLogedIn ?

          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/forgot-password' element={<ForgotPassword />} />
          </Routes>
          :
          <Layout>
            <Sidebar collapsed={collapsed} />

            {/* Right Side */}

            <Layout>
              <Header style={{
                padding: '0px',
                backgroundColor: 'white',
                display: 'flex',
                alignItems: 'center',
                height: '62px',
                paddingRight: '12px',
                position: 'sticky',
                top: 0,
                zIndex: 1
              }}>
                <Button
                  type="text"
                  icon={collapsed ? <RiMenuFold4Fill /> : <RiMenuFold3Fill />}
                  onClick={() => setCollapsed(!collapsed)}
                  style={{
                    fontSize: '16px',
                  }}
                />
                <Navbar />
              </Header>
              <PageLayout>
                <Routes>
                  {
                    routes.map((x: RouteType) => {
                      return (
                        <Route path={`/${x.path}`} element={x.component} />
                      )
                    })
                  }
                </Routes>
              </PageLayout>
            </Layout>
          </Layout>
      }
    </BrowserRouter>
  )
}

export default App
