import { constants } from "../constants/FEConstants"

export const initialState = {
  cartItems: [],
  totalPrice: 0
}

export const reducer = (state = initialState, action) => {

  const { type, payload } = action

  switch (type) {
    case constants.ADD_TO_CART:
      return {
        ...state,
        cartItems: payload.cartItems
      }

    case constants.REMOVE_FROM_CART:
      return {
        ...state,
        cartItems: payload.cartItems
      }

    case constants.CALCULATE_TOTAL_PRICE:
      return {
        ...state,
        totalPrice: payload.totalPrice
      }
    case constants.UPDATE_PRODUCT_QUANTITY:
      return {
        ...state,
        cartItems: payload.cartItems
      }

    default:
      throw new Error(`No case for type ${type} found in reducer.`)
  }
}