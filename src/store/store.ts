import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { wakeWindowApi } from '../hooks/api/wakeWindowApi'

export const createAppStore = () => {
  const store = configureStore({
    reducer: {
      [wakeWindowApi.reducerPath]: wakeWindowApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(wakeWindowApi.middleware),
  })

  setupListeners(store.dispatch)
  return store
}

export type AppStore = ReturnType<typeof createAppStore>
export type AppDispatch = AppStore['dispatch']
export type RootState = ReturnType<AppStore['getState']>

export const appStore = createAppStore()
