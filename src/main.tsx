import '@tyalau/ui/styles.css'
import { createRoot } from 'react-dom/client'
import { Provider } from '@/containers/Provider'
import App from '@/App'
import '@/App.css'

createRoot(document.getElementById('root')!).render(
  <Provider>
    <App />
  </Provider>
)
