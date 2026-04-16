import React from 'react';
import Hero from '../components/home/Hero';
import FeaturedProducts from '../components/home/FeaturedProducts';
import Categories from '../components/home/Categories';
import Gallery from '../components/home/Gallery';
import GridGallery from '../components/home/GridGallery';
import Testimonials from '../components/home/Testimonials';
import CTA from '../components/home/CTA';

const Home: React.FC = () => {
  return (
    <div className="bg-black">
      <Hero />
      <FeaturedProducts />
      <Categories />
      <GridGallery />
      <Gallery />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Home;
