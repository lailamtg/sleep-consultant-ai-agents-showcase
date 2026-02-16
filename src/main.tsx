import React from 'react'
import ReactDOM from 'react-dom/client'
import { StoreProvider } from './store/StoreProvider'
import { WakeWindowRecommendationPage } from './pages/WakeWindowRecommendationPage'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <StoreProvider>
            <WakeWindowRecommendationPage />
        </StoreProvider>
    </React.StrictMode>
)