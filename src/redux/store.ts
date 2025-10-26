import { configureStore } from '@reduxjs/toolkit';
import employeeReduder from './emplSlice';

export const reduxStore = configureStore({
  reducer: {
    employee: employeeReduder,
  },
});

export type RootState = ReturnType<typeof reduxStore.getState>;
export type AppDispatch = typeof reduxStore.dispatch;
