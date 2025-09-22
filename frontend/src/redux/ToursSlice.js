import {  createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchTours = createAsyncThunk(
    'tours/fetchTours',
    async ({ limit = 10, offset = 0 }) => {
        const response = await axios.get('/tours',
            {
            params: { limit, offset }
        });
        return response.data;
    }
);

const toursSlice = createSlice(
    {
    name: 'tours',
    initialState: {
        tours: [],
        loading: false,
        error: null,
        limit: 10,
        offset: 0
    },
    reducers: {
        setLimit(state, action)
        {
            state.limit = action.payload;
        },
        setOffset(state, action)
        {
            state.offset = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTours.pending, (state) =>
                {
                state.loading = true;
                state.error = null;
            }
            )
            .addCase(fetchTours.fulfilled, (state, action) =>
                {
                state.loading = false;
                state.tours = action.payload;
            }
            )
            .addCase(fetchTours.rejected, (state, action) =>
                {
                state.loading = false;
                state.error = action.error.message;
            }
            );
    }
});
export const { setLimit, setOffset } = toursSlice.actions;
export default toursSlice.reducer;