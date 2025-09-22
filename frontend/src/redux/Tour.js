import{ createSlice } from '@reduxjs/toolkit';

const tourSlice = createSlice({
    name: 'tour',
    initialState: {
        tours: [],
        loading: false,
        error: null,
    },
    reducers: {}
});
export default tourSlice.reducer;
export const {} = tourSlice.actions;