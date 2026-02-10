"use client";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  isVideo?: boolean;
  timeAgo: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: "Government Passes New Policy",
    description: "A new law has been passed affecting millions.",
    image: "/images/politics1.jpg",
    category: "Politics",
    timeAgo: "5 mins ago",
  },
  {
    id: 2,
    title: "Tech Startup Raises $50M",
    description: "Startup secures funding for expansion.",
    image: "/images/tech1.jpg",
    category: "Tech",
    timeAgo: "30 mins ago",
    isVideo: true,
  },
  {
    id: 3,
    title: "Sports Championship Highlights",
    description: "Highlights from last night's match.",
    image: "/images/sports1.jpg",
    category: "Sports",
    timeAgo: "1 hour ago",
  },
];

export default function LatestNews() {
  return (
    <section className="p-4">
      <h2 className="text-2xl font-bold mb-4">Latest News</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsData.map((news) => (
          <div
            key={news.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative">
              <img
                src={news.image}
                alt={news.title}
                className="w-full h-48 object-cover"
              />
              {news.isVideo && (
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-3xl">
                  ▶️
                </div>
              )}
            </div>
            <div className="p-4">
              <span className="text-sm bg-blue-600 px-2 py-1 rounded text-white">
                {news.category}
              </span>
              <h3 className="text-lg font-bold mt-2">{news.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{news.description}</p>
              <p className="text-xs text-gray-400 mt-1">{news.timeAgo}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
