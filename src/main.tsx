import '@tyalau/ui/styles.css'
import { createRoot } from 'react-dom/client'
import { ColorModeProvider } from '@/containers/ColorModeProvider'
import App from '@/App'
import '@/App.css'
import '@/theme.css'

createRoot(document.getElementById('root')!).render(
  <ColorModeProvider>
    <App />
  </ColorModeProvider>
)
