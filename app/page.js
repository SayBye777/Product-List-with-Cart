import Image from "next/image";

import OneDessert from "./components/OneDessert";
import Cart from "./components/Cart";

import data from "./data.json";

export default function Home() {
  return (
    <main className="font-redhat flex lg:flex-row gap-10 flex-col min-h-screen lg:p-30">
      <section className="md:w-2/3 mx-auto">
        <h1 className="text-3xl font-bold py-4">Desserts</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8">

          {data.map((dessert, index) => (
            <OneDessert key={index} id={index} dessert={dessert} />
          ))}
        </div>
      </section>
      <section className="lg:w-1/3 md:mx-auto lg:mx-0">
        <Cart />

      </section>
    </main>
  );
}
