import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// Third-party CSS (fonts / Bootstrap / icons) - loaded once, here only.
import '@fontsource/satisfy'
import '@fontsource/righteous'
import '@fontsource-variable/playwrite-dk-loopet'
import '@fontsource-variable/playwrite-us-modern'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import 'sweetalert2/dist/sweetalert2.min.css'

import '@/styles/global.css'
import AppProviders from '@/app/providers'
import App from '@/app/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProviders>
        <App />
      </AppProviders>
    </BrowserRouter>
  </StrictMode>,
)
