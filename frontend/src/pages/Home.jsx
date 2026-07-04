import HeroSection from '../components/HeroSection';
import ShortIntro from '../components/ShortIntro';
import QuickBooking from '../components/QuickBooking';
import PopularRooms from '../components/PopularRooms';
import PopularFood from '../components/PopularFood';
import ServicesHighlight from '../components/ServicesHighlight';
import WhyChooseUs from '../components/WhyChooseUs';
import Faq from '../components/Faq';

const Home = () => {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <ShortIntro />
      <QuickBooking />
      <PopularRooms />
      <PopularFood />
      <ServicesHighlight />
      <WhyChooseUs />
      <Faq />
    </div>
  );
};

export default Home;
