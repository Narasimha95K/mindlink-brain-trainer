import { create } from 'zustand'

const useStore = create((set) => ({
  focus: 0,
  stress: 0,
  relaxation: 0,
  setSignals: (data) => set(data)
}))

export default useStore
