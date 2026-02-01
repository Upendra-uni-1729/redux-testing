import { createSlice } from "@reduxjs/toolkit";

const accountSlice = createSlice({
  name: "account",
  initialState: {
    balance: 0,
    loan: 0,
    loanPurpose: "",
  },
  reducers: {
    deposit(state, action) {
      state.balance += action.payload;
    },
    withdraw(state, action) {
      state.balance -= action.payload;
    },
    loanRequest: {
      prepare(amount, purpose) {
        return { payload: { amount, purpose } };
      },
      reducer(state, action) {
        if (state.loan > 0) return;
        state.balance += action.payload.amount;
        state.loan += action.payload.amount;
        state.loanPurpose = action.payload.purpose;
      },
    },
    loanRepay(state, action) {
      state.balance -= state.loan;
      state.loan = 0;
      state.loanPurpose = "";
    },
  },
});

export const { withdraw, loanRequest, loanRepay } = accountSlice.actions;

export function deposit(amount, currency) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };

  //using THUNK with redux it ''ll do the fetching like act as a middle ware
  //before going to store.
  return async function (dispatch, getState) {
    const res = await fetch(
      `https://api.frankfurter.dev/v1/latest?base=${currency}&symbols=${"USD"}`,
    );
    const data = await res.json();
    const convertedAmount = (amount * data.rates.USD).toFixed(2);
    dispatch({ type: "account/deposit", payload: convertedAmount });
  };
}

export default accountSlice.reducer;

/*
export default function accoutReducer(state = intialState_account, action) {
  switch (action.type) {
    case "account/deposit":
      return {
        ...state,
        balance: state.balance + action.payload,
      };
    case "account/withdraw":
      return {
        ...state,
        balance: state.balance - action.payload,
      };
    case "account/loan":
      return {
        ...state,
        loan: action.payload.amount,
        loanPurpose: action.payload.purpose,
      };
    case "account/loanRepay":
      return {
        ...state,
        loan: 0,
        loanPurpose: "",
      };
    default:
      return state;
  }
}

//action Creators

export function deposit(amount, currency) {
  if (currency === "USD") return { type: "account/deposit", payload: amount };

  //using THUNK with redux it ''ll do the fetching like act as a middle ware
  //before going to store.
  return async function (dispatch, getState) {
    const res = await fetch(
      `https://api.frankfurter.dev/v1/latest?base=${currency}&symbols=${"USD"}`,
    );
    const data = await res.json();
    const convertedAmount = (amount * data.rates.USD).toFixed(2);
    dispatch({ type: "account/deposit", payload: convertedAmount });
  };
}
export function withdraw(amount) {
  return { type: "account/withdraw", payload: amount };
}
export function loanRequest(amount, purpose) {
  return {
    type: "account/loan",
    payload: { amount: amount, purpose: purpose },
  };
}
export function loanRepay() {
  return { type: "account/loanRepay" };
}

*/
