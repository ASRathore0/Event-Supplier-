import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { ProductCategories } from '../components/ProductCategories';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Gallery } from '../components/Gallery';
import { About } from '../components/About';
import { EnquiryForm } from '../components/EnquiryForm';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { FEATURED_PRODUCTS } from '../data/products';

export function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [preselectedProduct, setPreselectedProduct] = useState<string>(
    FEATURED_PRODUCTS[0].name
  );

  const handleEnquireProduct = (productName: string) => {
    setPreselectedProduct(productName);
    const target = document.getElementById('enquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F5F2EB]">
      <Navbar />
      <main>
        <Hero />
        <ProductCategories onSelectCategory={setSelectedCategory} />
        <FeaturedProducts
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onEnquireProduct={handleEnquireProduct}
        />
        <WhyChooseUs />
        <Gallery />
        <About />
        <EnquiryForm
          selectedProduct={preselectedProduct}
          onSelectProduct={setPreselectedProduct}
        />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
