//implementing with create slice old code is commented

import { createSlice } from "@reduxjs/toolkit";

const customerSlice = createSlice({
  name: "customer",
  initialState: {
    fullName: "",
    nationalId: "",
    createdAt: "",
  },
  reducer: {
    createAccount: {
      provide(fullName, nationalId) {
        return {
          payload: {
            fullName,
            nationalId,
            createdAt: new Date().toISOString(),
          },
        };
      },
      reducer(state, action) {
        state.fullName = action.payload.fullName;
        state.nationalId = action.payload.nationalId;
        state.createdAt = action.payload.createdaAt;
      },
    },
    updateDetails(state, action) {
      state.fullName = action.payload;
    },
  },
});

export const { createAccount, updateDetails } = customerSlice.actions;
export default customerSlice.reducer;

/*
//customer
const intialState_customer = {
  fullName: "",
  nationalId: "",
  createdAt: "",
};

export default function customerReducer(state = intialState_customer, action) {
  switch (action.type) {
    case "customer/createAccount":
      return {
        ...state,
        fullName: action.payload.fullName,
        nationalId: action.payload.nationalId,
        createdAt: action.payload.createdAt,
      };
    case "customer/updateDetails":
      return {
        ...state,
        fullName: action.payload,
      };
    default:
      return state;
  }
}

//customer actions
export function createAccount(fullName, nationalId) {
  return {
    type: "customer/createAccount",
    payload: { fullName, nationalId, createdAt: new Date().toISOString() },
  };
}

export function updateDetails(fullName) {
  return { type: "customer/updateDetails", payload: fullName };
}
*/
