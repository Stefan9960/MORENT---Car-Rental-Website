import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';

//Router
import { RouterProvider } from "react-router"
import router from "./router";
//CarContext
import { CarctxProvider } from './Context/CarContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CarctxProvider>
      <RouterProvider router={router} />
    </CarctxProvider>
  </StrictMode>
)
