import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import GeneralProvider from "./context/GeneralContext";

// import GeneralContextProvider from './context/GeneralContext.jsx'
// import {ChakraProvider} from '@chakra-ui/react'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>
  <GeneralProvider>
    <App />
  </GeneralProvider>
  </BrowserRouter>
  </StrictMode>,
)
