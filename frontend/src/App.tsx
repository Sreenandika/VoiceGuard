import { BrowserRouter } from 'react-router'
import AppRoutes from './routes/AppRoutes'
import useTheme from './hooks/useTheme'

export default function App() {
  useTheme()
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
