import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'

const initialState = {
    entities: {},
    status: 1
}

const passportSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        increment: (state) => { state.status += 1; },
        decrement: (state) => { state.status -= 1; },
        incrementByAmount: (state, action) => { state.value += action.payload; },
        productAdded: {
            reducer(state, action) {
                state.push(action.payload)
            },
            prepare(name, desc, price, amount) {
                return {
                    payload: {
                        id: 1,
                        name,
                        desc,
                        price,
                        amount,
                    },
                }
            },
        },
        todoAdded(state, action) {
            const todo = action.payload
            state.entities[todo.id] = todo
        },
        todoToggled(state, action) {
            const todoId = action.payload
            const todo = state.entities[todoId]
            todo.completed = !todo.completed
        }
    }
})


export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async () => {
        const response = await fetch('https://api.example.com/cat-products');
        const data = await response.json();
        return data;
    }
);



export const { increment, decrement, todosLoading } = passportSlice.actions

export default passportSlice