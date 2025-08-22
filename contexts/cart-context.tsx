"use client"

import type React from "react"

import { createContext, useContext, useReducer, type ReactNode } from "react"

interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  sizes?: string[]
  colors?: string[]
}

interface CartItem {
  id: string
  product: Product
  customization: {
    size?: string
    color?: string
    lineDrawing: string
    originalImage: string
  }
  quantity: number
}

interface CartState {
  items: CartItem[]
  isOpen: boolean
  showCheckout: boolean
  showOrderConfirmation: boolean
  orderId: string | null
}

type CartAction =
  | { type: "ADD_ITEM"; payload: { product: Product; customization: any } }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" }
  | { type: "SHOW_CHECKOUT" }
  | { type: "HIDE_CHECKOUT" }
  | { type: "SHOW_ORDER_CONFIRMATION"; payload: string }
  | { type: "HIDE_ORDER_CONFIRMATION" }

const CartContext = createContext<{
  state: CartState
  dispatch: React.Dispatch<CartAction>
  addItem: (product: Product, customization: any) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  showCheckout: () => void
  hideCheckout: () => void
  showOrderConfirmation: (orderId: string) => void
  hideOrderConfirmation: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
} | null>(null)

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { product, customization } = action.payload
      const itemId = `${product.id}-${customization.size || ""}-${customization.color || ""}`

      const existingItem = state.items.find((item) => item.id === itemId)

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) => (item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item)),
        }
      }

      return {
        ...state,
        items: [
          ...state.items,
          {
            id: itemId,
            product,
            customization,
            quantity: 1,
          },
        ],
      }
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      }

    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.id === action.payload.id ? { ...item, quantity: Math.max(0, action.payload.quantity) } : item,
          )
          .filter((item) => item.quantity > 0),
      }

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
      }

    case "TOGGLE_CART":
      return {
        ...state,
        isOpen: !state.isOpen,
        showCheckout: false,
      }

    case "OPEN_CART":
      return {
        ...state,
        isOpen: true,
        showCheckout: false,
      }

    case "CLOSE_CART":
      return {
        ...state,
        isOpen: false,
        showCheckout: false,
      }

    case "SHOW_CHECKOUT":
      return {
        ...state,
        showCheckout: true,
        isOpen: false,
      }

    case "HIDE_CHECKOUT":
      return {
        ...state,
        showCheckout: false,
      }

    case "SHOW_ORDER_CONFIRMATION":
      return {
        ...state,
        showOrderConfirmation: true,
        showCheckout: false,
        isOpen: false,
        orderId: action.payload,
      }

    case "HIDE_ORDER_CONFIRMATION":
      return {
        ...state,
        showOrderConfirmation: false,
        orderId: null,
      }

    default:
      return state
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isOpen: false,
    showCheckout: false,
    showOrderConfirmation: false,
    orderId: null,
  })

  const addItem = (product: Product, customization: any) => {
    dispatch({ type: "ADD_ITEM", payload: { product, customization } })
  }

  const removeItem = (id: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: id })
  }

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  const toggleCart = () => {
    dispatch({ type: "TOGGLE_CART" })
  }

  const openCart = () => {
    dispatch({ type: "OPEN_CART" })
  }

  const closeCart = () => {
    dispatch({ type: "CLOSE_CART" })
  }

  const showCheckout = () => {
    dispatch({ type: "SHOW_CHECKOUT" })
  }

  const hideCheckout = () => {
    dispatch({ type: "HIDE_CHECKOUT" })
  }

  const showOrderConfirmation = (orderId: string) => {
    dispatch({ type: "SHOW_ORDER_CONFIRMATION", payload: orderId })
  }

  const hideOrderConfirmation = () => {
    dispatch({ type: "HIDE_ORDER_CONFIRMATION" })
  }

  const getTotalItems = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return state.items.reduce((total, item) => total + item.product.price * item.quantity, 0)
  }

  return (
    <CartContext.Provider
      value={{
        state,
        dispatch,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        toggleCart,
        openCart,
        closeCart,
        showCheckout,
        hideCheckout,
        showOrderConfirmation,
        hideOrderConfirmation,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
