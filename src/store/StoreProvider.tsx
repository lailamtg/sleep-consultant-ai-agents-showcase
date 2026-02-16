import { PropsWithChildren, useMemo } from 'react'
import { Provider } from 'react-redux'
import { AppStore, appStore, createAppStore } from './store'

interface StoreProviderProps {
  store?: AppStore
}

export const StoreProvider = ({ children, store }: PropsWithChildren<StoreProviderProps>) => {
  const runtimeStore = useMemo(() => store ?? appStore ?? createAppStore(), [store])
  return <Provider store={runtimeStore}>{children}</Provider>
}

