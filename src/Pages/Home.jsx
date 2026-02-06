import React from "react";
import Carousel from "../Components/Carasoul"; // Ensure correct path

export const Home = () => {
  const images = [
    "https://png.pngtree.com/thumb_back/fh260/background/20220314/pngtree-exercise-equipment-in-the-gym-image_1051349.jpg",
    "https://gymleco.com/cdn/shop/files/A7S00848-1-1-scaled.jpg?v=1734000777&width=2560",
    "https://images.unsplash.com/photo-1649847727298-27a50354bd46?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE4fHx8ZW58MHx8fHx8",
    "https://c1.wallpaperflare.com/preview/828/253/109/barbell-exercise-fitness-man-indoor-poster.jpg"
  ];

  // Gym/Fitness related content for each slide
  const slidesContent = [
    {
      title: "Transform Your Body",
      subtitle: "Fitness Revolution",
      description: "Experience state-of-the-art equipment and personalized training programs",
      ctaText: "Join Now",
      ctaLink: "/membership"
    },
    {
      title: "Premium Gym Equipment",
      subtitle: "Quality & Performance",
      description: "Train with the best tools designed for professional athletes",
      ctaText: "Explore Equipment",
      ctaLink: "/equipment"
    },
    {
      title: "Expert Trainers",
      subtitle: "Personal Guidance",
      description: "Get guidance from certified trainers with years of experience",
      ctaText: "Meet Our Trainers",
      ctaLink: "/trainers"
    },
    {
      title: "Achieve Your Goals",
      subtitle: "Results Driven",
      description: "Join thousands who have transformed their lives with us",
      ctaText: "Start Journey",
      ctaLink: "/start"
    }
  ];

  return (
    <div className="w-full">
      {/* Pass slidesContent prop to Carousel */}
      <Carousel 
        images={images} 
        slidesContent={slidesContent}
        autoSlide={true} 
        interval={4000} 
      />
      
      {/* Optional: Add some content below the carousel */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-6">Welcome to Our Fitness Center</h2>
        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
          We provide world-class fitness facilities, expert trainers, and a supportive community 
          to help you achieve your health and fitness goals.
        </p>
      </div>
    </div>
  );
};