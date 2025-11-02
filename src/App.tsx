import './App.css'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import AlertCenterPage from './pages/AlertCenterPage'
import AnalyticsPage from './pages/AnalyticsPage'
import '@momentum-design/fonts/dist/css/fonts.css';
import '@momentum-design/tokens/dist/css/components/complete.css';
import { ThemeProvider, IconProvider } from '@momentum-design/components/react'
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AssistantUIProvider } from './state/assistantUI.tsx';

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  return (
    <BrowserRouter>
      <AssistantUIProvider>
        <ThemeProvider themeclass={`mds-theme-stable-${theme}Webex`}>
          <IconProvider iconSet='momentum-icons'>
            <MainLayout theme={theme} setTheme={setTheme}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/alert-center" element={<AlertCenterPage />} />
                <Route path="/analytics" element={<AnalyticsPage />} />
              </Routes>
            </MainLayout>
          </IconProvider>
        </ThemeProvider>
      </AssistantUIProvider>
    </BrowserRouter>
  )
}

export default App
