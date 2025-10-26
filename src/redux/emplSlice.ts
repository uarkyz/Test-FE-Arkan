import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface employeeState {
  selectedId: number | null;
}

const initialState: employeeState = {
  selectedId: null,
};

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    setSelectedId: (state, action: PayloadAction<number>) => {
      state.selectedId = action.payload;
    },
    clearSelectedId: state => {
      state.selectedId = null;
    },
  },
});

export const { setSelectedId, clearSelectedId } = employeeSlice.actions;
export default employeeSlice.reducer;
