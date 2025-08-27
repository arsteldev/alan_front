import {applyMiddleware, configureStore} from '@reduxjs/toolkit'
import passportSlice from "./passportSlice";
import logger from 'redux-logger';
import mainSlice from "./mainSlice";




const store = configureStore({
    reducer: {
        passport: passportSlice.reducer,
        main: mainSlice.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(logger),
});



export default store