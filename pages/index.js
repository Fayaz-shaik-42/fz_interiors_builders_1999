import Header from '../components/Header';
import AboutSection from '../components/AboutSection';
import CategoriesSection from '../components/CategoriesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '20px' }}>
        <AboutSection />
        <CategoriesSection />
        <WhyChooseUs />
      </main>
      <Footer />
    </>
  );
}
