"use client"
import Image from "next/image"
import { useDessert } from "../store/useDessert"

export default function OneDessert({ dessert, id }) {
  const incrementDessert = useDessert((state) => state.incrementDessert)
  const decrementDessert = useDessert((state) => state.decrementDessert)
  const desserts = useDessert((state) => state.desserts)
  const count = desserts[id] || 0

  return (
    <article className="relative pb-8">
      
      <div className="relative">
        
        <Image
          src={dessert.image.mobile}
          alt={dessert.name}
          width={250}
          height={250}
          className={`rounded-lg md:hidden w-full ${
            count > 0 ? "border-2 border-rose-800" : "border-2 border-transparent"
          }`}
        />

        
        <Image
          src={dessert.image.tablet}
          alt={dessert.name}
          width={250}
          height={250}
          className={`rounded-lg hidden md:block lg:hidden w-full ${
            count > 0 ? "border-2 border-rose-800" : "border-2 border-transparent"
          }`}
        />

        
        <Image
          src={dessert.image.desktop}
          alt={dessert.name}
          width={200}
          height={200}
          className={`rounded-lg hidden lg:block w-full ${
            count > 0 ? "border-2 border-rose-800" : "border-2 border-transparent"
          }`}
        />

        
        {count === 0 ? (
          <div
            onClick={() => incrementDessert(id)}
            className="
              absolute -bottom-5 left-1/2 -translate-x-1/2 
              flex items-center justify-center gap-2 
              border-2 border-rose-900 bg-background 
              px-4 py-2 rounded-4xl cursor-pointer 
              text-sm font-medium
              w-[140px] lg:w-40
              hover:bg-rose-50 transition
            "
          >
            <Image
              src="/assets/images/icon-add-to-cart.svg"
              alt="Add to cart"
              width={18}
              height={18}
            />
            <p className="whitespace-nowrap">Add to Cart</p>
          </div>
        ) : (
          <div
            className="
              absolute -bottom-5 left-1/2 -translate-x-1/2 
              flex items-center justify-center gap-5 
              bg-red-700 rounded-4xl border-2 border-transparent 
              px-4 py-2 
              w-[140px] lg:w-40
            "
          >
            <div
              className="w-6 h-6 flex items-center justify-center cursor-pointer rounded-full border-2 border-white hover:bg-red-600"
              onClick={() => decrementDessert(id)}
            >
              <Image
                src="/assets/images/icon-decrement-quantity.svg"
                alt="Decrease"
                width={15}
                height={15}
              />
            </div>
            <p className="font-semibold w-5 text-white text-center">{count}</p>
            <div
              className="w-6 h-6 flex items-center justify-center cursor-pointer rounded-full border-2 border-white hover:bg-red-600"
              onClick={() => incrementDessert(id)}
            >
              <Image
                src="/assets/images/icon-increment-quantity.svg"
                alt="Increase"
                width={15}
                height={15}
              />
            </div>
          </div>
        )}
      </div>

      
      <p className="mt-6 text-gray-700">{dessert.category}</p>
      <h2 className="font-semibold text-lg">{dessert.name}</h2>
      <span className="text-amber-700 font-bold">${dessert.price.toFixed(2)}</span>
    </article>
  )
}
