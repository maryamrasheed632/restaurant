// src/app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-red-800 mb-4">
Restaurant
      </h1>

      {/* Picture */}
      <div className="rounded-xl shadow-lg overflow-hidden mb-4">
        <Image
          src="/rsturnt.jpeg" // Put your image inside public/mypic.jpg
          alt="My Picture"
          width={300}
          height={300}
          className="object-cover"
        />
      </div>

      {/* Info */}
      <p className="text-lg text-black-600 text-center max-w-lg">
 A restaurant is an establishment that prepares and serves food and drinks to paying customers, often for consumption on-site, but also offering take-out and delivery services. Restaurants vary widely in price, cuisine, and service model, from fast-food chains and cafeterias to mid-priced family restaurants and high-priced luxury establishments. Key components typically include a menu, tables and chairs, and staff who prepare and serve meals. 
      </p>
    </main>
  );
}