"use client";

interface HeroProps {
  title: string;
  description: string;
  image: string;
  category: string;
  isVideo?: boolean;
}

export default function Hero({
  title,
  description,
  image,
  category,
  isVideo = false,
}: HeroProps) {
  return (
    <div className="relative bg-gray-200 rounded-lg overflow-hidden my-4 shadow-lg">
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover sm:h-80"
      />
      {isVideo && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-5xl">
          ▶️
        </div>
      )}
      <div className="absolute bottom-0 left-0 p-4 bg-black bg-opacity-50 w-full text-white">
        <span className="text-sm bg-red-600 px-2 py-1 rounded">{category}</span>
        <h2 className="text-xl font-bold mt-1">{title}</h2>
        <p className="text-sm">{description}</p>
      </div>
    </div>
  );
}
