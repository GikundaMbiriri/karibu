import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import CommunityCulture from "@/components/CommunityCulture";
import FeatureSplit from "@/components/FeatureSplit";
import DestinationNews from "@/components/DestinationNews";
import GalleryRow from "@/components/GalleryRow";
import DualPromo from "@/components/DualPromo";
import PopularPlaces from "@/components/PopularPlaces";
import StorySection from "@/components/StorySection";
import CultureEvents from "@/components/CultureEvents";
import CityscapeFeature from "@/components/CityscapeFeature";
import WordCloud from "@/components/WordCloud";
import AlternatingStrips from "@/components/AlternatingStrips";
import WhatsOn from "@/components/WhatsOn";
import SocialGrid from "@/components/SocialGrid";
import Footer from "@/components/Footer";
import { images } from "@/lib/images";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Intro />
        <CommunityCulture />
        <FeatureSplit
          image={images.dining}
          alt="Fresh Kenyan cuisine"
          title="Dining"
          body="From nyama choma joints to fine coastal seafood, taste the flavours that define Kenya's tables — markets, kitchens, and everything in between."
          imageSide="left"
          tone="teal"
        />
        <DestinationNews />
        <GalleryRow />
        <DualPromo />
        <FeatureSplit
          image={images.food2}
          alt="Taste of Kenya dishes"
          title="Taste of Kenya"
          body="Street snacks, farm-to-table feasts, and recipes passed through generations. A culinary map of the country in every bite."
          imageSide="right"
          tone="teal"
        />
        <PopularPlaces />
        <StorySection />
        <CultureEvents />
        <CityscapeFeature />
        <WordCloud />
        <AlternatingStrips />
        <WhatsOn />
        <SocialGrid />
      </main>
      <Footer />
    </>
  );
}
