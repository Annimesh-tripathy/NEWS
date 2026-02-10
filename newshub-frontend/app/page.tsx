import Header from "../components/Header";
import BreakingNews from "../components/BreakingNews";
import Hero from "../components/Hero";








import LatestNews from "../components/LatestNews";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <Header />
      <BreakingNews />

      {/* Hero / Featured News */}
      <section className="p-4">
        <Hero
          title="Major Storm Hits California"
          description="Thousands of people are evacuated as storm approaches the coast."
          image="/images/storm.jpeg"
          category="World"
          isVideo={false}
        />
        <Hero
          title="Exclusive Interview with Tech CEO"
          description="Insights into the future of AI and technology."
          image="/images/ceo-interview.jpg"
          category="Tech"
          isVideo={true}
        />
      </section>

      {/* Latest News Feed */}
      <LatestNews />
    </main>
  );
}
