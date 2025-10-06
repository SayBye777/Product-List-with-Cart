"use client"
import Image from "next/image"
import { useState } from "react"

import { useDessert } from "../store/useDessert"
import data from "../data.json"

export default function Cart() {
  const desserts = useDessert((state) => state.desserts)
  const removeOneDessert = useDessert((state) => state.removeOneDessert)
  const removeAllDesserts = useDessert((state) => state.removeAllDesserts)

  const dessertIds = Object.keys(desserts)
  const totalItems = dessertIds.reduce((sum, id) => sum + desserts[id], 0)
  const totalPrice = dessertIds.reduce(
    (sum, id) => sum + data[id].price * desserts[id],
    0
  )

  const [isCheckout, setIsCheckout] = useState(false)

  return (
    <div className="shadow-md rounded-2xl p-6 bg-white">
      <h1 className="text-rose-900 font-bold text-xl mb-4">
        Your Cart ({totalItems})
      </h1>

      <div className="flex flex-col gap-4">
        {dessertIds.length === 0 ? (
          <div className="flex flex-col items-center p-4 text-center">
            <Image
              src="/assets/images/illustration-empty-cart.svg"
              alt="Empty cart"
              width={200}
              height={200}
            />
            <p className="text-gray-600 mt-4">
              Your added items will appear here.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {dessertIds.map((id) => {
              const dessert = data[id]
              const count = desserts[id]
              const totalPrice = dessert.price * count

              return (
                <div
                  key={id}
                  className="flex justify-between items-center border-b border-gray-200 pb-2"
                >
                  <div className="flex flex-col">
                    <p className="font-semibold">{dessert.name}</p>
                    <div className="text-sm text-amber-700">
                      <span className="font-semibold text-rose-900">{count}x</span>{" "}
                      @ ${dessert.price.toFixed(2)}
                      <span className="ml-2 font-semibold text-gray-800">
                        ${totalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <Image
                    src="/assets/images/icon-remove-item.svg"
                    alt="Remove item"
                    width={20}
                    height={20}
                    onClick={() => removeOneDessert(id)}
                    className="cursor-pointer"
                  />
                </div>
              )
            })}

            <div className="flex justify-between pt-4 font-semibold">
              <span>Order Total</span>
              <span className="text-bold text-xl">${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex items-center mx-auto">
              <Image
                src="/assets/images/icon-carbon-neutral.svg"
                alt="Carbon Neutral"
                width={20}
                height={20}
              />
              <p className="ml-2">
                This is a <span className="font-semibold">carbon-neutral</span>{" "}
                delivery
              </p>
            </div>

            <button
              onClick={() => setIsCheckout(true)}
              className="bg-red-700 text-white w-full py-3 rounded-lg mt-4 hover:bg-rose-800 transition-colors cursor-pointer"
            >
              Confirm Order
            </button>
          </div>
        )}
      </div>

      
      {isCheckout && (
        <div className="h-screen w-full fixed top-0 left-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-[90%] max-w-md">
            <Image
              src="/assets/images/icon-order-confirmed.svg"
              alt="Order Confirmed"
              width={40}
              height={40}
              className="mx-auto mb-4"
            />
            <h1 className="font-bold text-2xl text-rose-900">
              Order Confirmed
            </h1>
            <p className="text-gray-600 mb-6">
              We hope you enjoy your food!
            </p>

            
            <div className="bg-gray-100 rounded-lg p-4 mb-6">
              {dessertIds.map((id) => {
                const dessert = data[id]
                const count = desserts[id]
                const total = dessert.price * count

                return (
                  <div
                    key={id}
                    className="flex justify-between items-center mb-3 last:mb-0 border-b border-gray-200 pb-2"
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={dessert.image.thumbnail}
                        alt={dessert.name}
                        width={50}
                        height={50}
                        className="rounded-md"
                      />
                      <div className="text-left">
                        <p className="font-semibold text-gray-800">{dessert.name}</p>
                        <p className="text-sm text-gray-500">
                          {count}x{" "}
                          <span className="text-gray-400">
                            @ ${dessert.price.toFixed(2)}
                          </span>
                        </p>
                      </div>
                    </div>
                    <p className="font-semibold">${total.toFixed(2)}</p>
                  </div>
                )
              })}

              
              <div className="flex justify-between font-semibold pt-4">
                <span>Order Total</span>
                <span className="text-xl">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCheckout(false)
                removeAllDesserts()
              }}
              className="bg-red-700 text-white w-full py-3 rounded-lg mt-2 hover:bg-rose-800 transition-colors cursor-pointer"
            >
              Start New Order
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
