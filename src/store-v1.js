import { applyMiddleware, combineReducers, createStore } from "redux";
import { thunk } from "redux-thunk";
import accoutReducer from "./features/accounts/accountSlice";
import customerReducer from "./features/customers/customerSlice";

const reducers = combineReducers({
  account: accoutReducer,
  customer: customerReducer,
});

const store = createStore(reducers, applyMiddleware(thunk));

export default store;
