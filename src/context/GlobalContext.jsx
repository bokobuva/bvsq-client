import { createContext, useReducer, useEffect, useState } from "react";
import { reducer, initialState } from "./reducer";
import { constants } from "../constants/FEConstants";
import PropTypes from "prop-types";

export const Context = createContext();

export const GlobalContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [YTChannelLink, setYTChannelLink] = useState(
    "https://www.youtube.com/@BlackVipers/videos"
  );

  useEffect(() => {
    const localStorageItems = localStorage.getItem("cartItems");
    const localStorageTotalPrice = localStorage.getItem("totalPrice");

    if (localStorageItems) {
      dispatch({
        type: constants.ADD_TO_CART,
        payload: {
          cartItems: JSON.parse(localStorageItems),
        },
      });
      dispatch({
        type: constants.CALCULATE_TOTAL_PRICE,
        payload: {
          totalPrice: JSON.parse(localStorageTotalPrice),
        },
      });
    }
  }, []);

  useEffect(() => {
    if (state.cartItems.length > 0) {
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
      localStorage.setItem("totalPrice", JSON.stringify(state.totalPrice));
    }
  }, [state.cartItems, state.totalPrice]);

  const handleAddToCart = (newItem, quantityArg) => {
    const existingItem = state.cartItems.find((item) => item.id === newItem.id);
    const updatedCartItems = existingItem
      ? state.cartItems.map((item) =>
          item.id === newItem.id
            ? {
                ...item,
                quantity: quantityArg
                  ? item.quantity + +quantityArg
                  : item.quantity + 1,
              }
            : item
        )
      : [...state.cartItems, { ...newItem, quantity: +quantityArg || 1 }];

    updatePrice(updatedCartItems);

    dispatch({
      type: constants.ADD_TO_CART,
      payload: {
        cartItems: updatedCartItems,
      },
    });
  };

  const handleRemoveFromCart = (removedItem) => {
    const updatedCartItems = state.cartItems.filter(
      (item) => item.id !== removedItem.id
    );
    updatePrice(updatedCartItems);

    localStorage.removeItem("cartItems");

    dispatch({
      type: constants.REMOVE_FROM_CART,
      payload: {
        cartItems: updatedCartItems,
      },
    });
  };

  const handleUpdateProductQuantity = (product, quantityArg) => {
    const updatedCartItems = state.cartItems.map((item) =>
      item.id === product.id ? { ...product, quantity: +quantityArg } : item
    );
    updatePrice(updatedCartItems);

    dispatch({
      type: constants.UPDATE_PRODUCT_QUANTITY,
      payload: {
        cartItems: updatedCartItems,
      },
    });
  };

  const updatePrice = (items) => {
    const totalPrice = items.reduce((acc, item) => {
      return acc + +item.price * item.quantity;
    }, 0);

    dispatch({
      type: constants.CALCULATE_TOTAL_PRICE,
      payload: {
        totalPrice,
      },
    });
  };

  const contextObj = {
    cartItems: state.cartItems,
    totalPrice: state.totalPrice,
    handleAddToCart,
    handleRemoveFromCart,
    handleUpdateProductQuantity,
    YTChannelLink,
    setYTChannelLink,
  };

  return <Context.Provider value={contextObj}>{children}</Context.Provider>;
};

GlobalContextProvider.propTypes = {
  children: PropTypes.node,
};
