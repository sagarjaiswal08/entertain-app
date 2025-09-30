import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, ArrowRight, Calendar } from 'lucide-react';

const StarClinchPrototype = () => {
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);
  const [showsIndex, setShowsIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('photos');
  const [currentCategory, setCurrentCategory] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const categories = [
    { 
      name: 'Singers', 
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=600&fit=crop',
      curved: 'Dancers'
    },
    { 
      name: 'Dancers', 
      image: 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=600&h=600&fit=crop',
      curved: 'Musicians'
    },
    { 
      name: 'Musicians', 
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=600&fit=crop',
      curved: 'Comedians'
    },
    { 
      name: 'Comedians', 
      image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=600&h=600&fit=crop',
      curved: 'Performers'
    },
    { 
      name: 'Performers', 
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=600&fit=crop',
      curved: 'Artists'
    }
  ];

  const handleCategoryChange = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentCategory((prev) => (prev + 1) % categories.length);
      setIsTransitioning(false);
    }, 300);
  };

  const pages = ['hero', 'gallery', 'cards', 'team', 'shows', 'talents'];

  const singerImages = [
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=400&fit=crop'
  ];

  const shows = [
    { 
      artist: 'Nora Fatehi', 
      event: 'for an event hosted by XYZ performed at Pune', 
      date: '14 March 2023', 
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=800&fit=crop' 
    }
  ];

  // Hero Page
  const HeroPage = () => (
    <div className="relative w-full h-full flex items-center justify-between px-20 overflow-hidden">
      <div className="absolute top-8 left-8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <span className="text-white text-sm font-bold">SC</span>
        </div>
      </div>

      {/* Curved Text on Left */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 z-10">
        <svg width="200" height="400" viewBox="0 0 200 400" className="overflow-visible">
          <defs>
            <path id="curve" d="M 50,350 A 150,150 0 0,1 50,50" fill="transparent"/>
          </defs>
          <text className="text-6xl font-light fill-gray-600" style={{ letterSpacing: '0.1em' }}>
            <textPath href="#curve" startOffset="50%" textAnchor="middle">
              {categories[currentCategory].curved}
            </textPath>
          </text>
        </svg>
      </div>

      <div className="z-10">
        <h1 className={`text-white text-8xl font-bold transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
          {categories[currentCategory].name}
        </h1>
      </div>

      <div className="relative">
        <div 
          className={`w-[500px] h-[500px] rounded-full overflow-hidden border-8 border-transparent bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-[8px] animate-pulse-slow shadow-2xl transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-black">
            <img 
              src={categories[currentCategory].image}
              alt={categories[currentCategory].name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="absolute -bottom-4 right-20 animate-bounce-slow">
          <div 
            onClick={handleCategoryChange}
            className="bg-gradient-to-r from-pink-500 to-red-500 rounded-full p-4 cursor-pointer transform hover:scale-110 transition-transform"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </div>
        </div>
      </div>

      <div className="z-10 text-right">
        <p className="text-gray-400 text-3xl mb-2">Choose</p>
        <p className="text-gray-400 text-3xl mb-2">from <span className="text-white text-5xl font-bold">100+</span></p>
        <p className="text-gray-400 text-3xl mb-6">Categories</p>
        <div className="text-pink-400 text-lg flex items-center gap-2 ml-auto hover:gap-4 transition-all group cursor-pointer">
          Explore all categories 
          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2">
        <p 
          onClick={handleCategoryChange}
          className="text-gray-500 text-lg cursor-pointer hover:text-gray-300 transition-colors"
        >
          Click here to view more
        </p>
      </div>
    </div>
  );

  // Gallery Page
  const GalleryPage = () => (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div className="absolute top-8 left-8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <span className="text-white text-sm font-bold">SC</span>
        </div>
      </div>

      <div className="flex gap-4 mb-12">
        <button 
          onClick={() => setActiveTab('photos')}
          className={`px-8 py-3 rounded-full font-medium transition-all ${
            activeTab === 'photos' 
              ? 'bg-white text-gray-900' 
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          Photos
        </button>
        <button 
          onClick={() => setActiveTab('videos')}
          className={`px-8 py-3 rounded-full font-medium transition-all ${
            activeTab === 'videos' 
              ? 'bg-white text-gray-900' 
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          Videos
        </button>
      </div>

      <div className="relative">
        <div className="grid grid-cols-4 gap-6 max-w-5xl">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div 
              key={i}
              className="relative group cursor-pointer overflow-hidden rounded-3xl transform hover:scale-105 transition-all duration-300"
              style={{
                animation: `fadeInUp 0.5s ease-out ${i * 0.1}s both`
              }}
            >
              {i % 2 === 0 ? (
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-gray-700 group-hover:border-pink-500 transition-colors">
                  <img 
                    src={singerImages[i % 4]}
                    alt={`Artist ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ) : (
                <div className="w-48 h-48 rounded-2xl overflow-hidden border-4 border-gray-700 group-hover:border-pink-500 transition-colors">
                  <img 
                    src={singerImages[i % 4]}
                    alt={`Artist ${i + 1}`}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-300"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-2 mt-12">
        {[0, 1, 2, 3].map((i) => (
          <div 
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === 0 ? 'w-12 bg-white' : 'w-8 bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );

  // Cards Page
  const CardsPage = () => (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="absolute top-8 left-8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <span className="text-white text-sm font-bold">SC</span>
        </div>
      </div>

      <div className="absolute left-32 top-1/3">
        <h2 className="text-white text-5xl font-medium mb-2">Late Night Maggie</h2>
        <p className="text-white text-4xl font-light">Party for the boost</p>
      </div>

      <div className="relative">
        <div 
          className="w-[400px] h-[500px] rounded-[40px] overflow-hidden shadow-2xl transform rotate-6 hover:rotate-12 transition-all duration-500"
          style={{ animation: 'float 3s ease-in-out infinite' }}
        >
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=800&fit=crop"
            alt="Food"
            className="w-full h-full object-cover"
          />
        </div>

        <div 
          className="absolute -bottom-24 -right-32 w-[400px] h-[500px] rounded-[40px] overflow-hidden shadow-2xl transform -rotate-12 hover:-rotate-6 transition-all duration-500"
          style={{ animation: 'float 3s ease-in-out infinite 1.5s' }}
        >
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=800&fit=crop"
            alt="Food"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2">
        <p className="text-gray-500 text-4xl font-light">Late Night Maggie</p>
      </div>
    </div>
  );

  // Team Page
  const TeamPage = () => (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div className="absolute top-8 left-8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <span className="text-white text-sm font-bold">SC</span>
        </div>
      </div>

      <h2 className="text-white text-5xl font-medium mb-16">Meet Our Starclinch Squads</h2>

      <div className="relative flex items-center gap-12">
        <button 
          onClick={() => setCurrentCarouselIndex(Math.max(0, currentCarouselIndex - 1))}
          className="w-14 h-14 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <div className="relative">
          <div className="absolute -left-48 top-1/2 -translate-y-1/2 opacity-30 scale-75">
            <div className="w-64 h-64 rounded-[60px] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=400&fit=crop" alt="Team" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="w-96 h-96 rounded-[80px] overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300 border-4 border-blue-500">
            <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=600&fit=crop" alt="Team" className="w-full h-full object-cover" />
          </div>

          <div className="absolute -right-48 top-1/2 -translate-y-1/2 opacity-30 scale-75">
            <div className="w-64 h-64 rounded-[60px] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=400&fit=crop" alt="Team" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <button 
          className="w-14 h-14 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="mt-12 text-center max-w-2xl">
        <div className="inline-block px-6 py-2 bg-teal-600 rounded-full text-white text-sm mb-4">
          5 Members
        </div>
        <h3 className="text-white text-4xl font-semibold mb-4">Design Dynamos</h3>
        <p className="text-gray-400 text-lg mb-6">
          The artists behind the visuals. These design superheroes bring ideas to life, painting our projects with creativity and imagination
        </p>
        <button className="text-teal-400 text-lg flex items-center gap-2 mx-auto hover:gap-4 transition-all group">
          Our design team is growing. Apply Now
          <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </div>
  );

  // Shows Page
  const ShowsPage = () => (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="absolute top-8 left-8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <span className="text-white text-sm font-bold">SC</span>
        </div>
      </div>

      <div className="absolute top-32 left-0 right-0 text-center">
        <div className="text-white text-lg font-light tracking-widest transform -rotate-45 origin-center absolute -left-24 top-0 whitespace-nowrap">
          HEADLIGHTS OF TODAY ⭐ HEADLIGHTS OF TO
        </div>
        <h2 className="text-white text-5xl font-medium">
          Recent shows made star-studded via StarClinch
        </h2>
      </div>

      <div className="flex items-center gap-12">
        <button 
          onClick={() => setShowsIndex(Math.max(0, showsIndex - 1))}
          className="w-16 h-16 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-7 h-7 text-white" />
        </button>

        <div className="relative">
          <div className="w-[450px] h-[600px] rounded-[60px] overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
            <img 
              src={shows[showsIndex].image}
              alt={shows[showsIndex].artist}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="max-w-md">
          <h3 className="text-white text-4xl font-semibold mb-4">
            {shows[showsIndex].artist} <span className="text-gray-400 font-light">{shows[showsIndex].event}</span>
          </h3>
          <div className="flex items-center gap-2 text-gray-400 text-lg">
            <Calendar className="w-5 h-5" />
            {shows[showsIndex].date}
          </div>
        </div>

        <button 
          onClick={() => setShowsIndex(Math.min(shows.length - 1, showsIndex + 1))}
          className="w-16 h-16 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
        >
          <ChevronRight className="w-7 h-7 text-white" />
        </button>
      </div>

      <div className="absolute bottom-32 right-0 text-white text-lg font-light tracking-widest transform -rotate-45 origin-center whitespace-nowrap">
        DAY ⭐ HEADLIGHTS OF TODAY ⭐ HEADLIGHTS
      </div>
    </div>
  );

  // Talents Page
  const TalentsPage = () => (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="absolute top-8 left-8">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <span className="text-white text-sm font-bold">SC</span>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-purple-900/40 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-pink-900/40 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 text-center max-w-4xl">
        <div className="mb-12 relative">
          <span className="absolute -top-8 left-1/4 text-pink-400 text-lg italic animate-fade-in" style={{animation: 'fadeIn 1s ease-out 0.5s both'}}>
            we are the team of
          </span>
          <div className="inline-block relative">
            <span className="absolute -top-4 -left-12 px-4 py-1 bg-gray-800 rounded-full text-gray-300 text-sm transform -rotate-6 animate-fade-in" style={{animation: 'fadeIn 1s ease-out 1s both'}}>
              Fun
            </span>
            <h1 className="text-white text-7xl font-bold mb-4">
              20+Talented Folks
            </h1>
            <span className="absolute -top-2 -right-16 px-4 py-1 bg-gray-800 rounded-full text-gray-300 text-sm transform rotate-12 animate-fade-in" style={{animation: 'fadeIn 1s ease-out 1.5s both'}}>
              Inclusive
            </span>
          </div>
        </div>

        <p className="text-gray-300 text-xl mb-4 leading-relaxed">
          From passion-driven dedication to impactful contribution,
        </p>
        <p className="text-gray-300 text-xl mb-12 leading-relaxed">
          we do it all here. We are growing and will be excited to hear from you !
        </p>

        <button className="px-10 py-4 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white text-lg font-medium rounded-full inline-flex items-center gap-3 mx-auto transform hover:scale-105 transition-all shadow-lg hover:shadow-pink-500/50">
          Join our team
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="mt-16 flex justify-center gap-8 text-gray-500 text-sm flex-wrap">
          {['Focused', 'Collaborative', 'United', 'Vibrant', 'Dynamic', 'Motivated'].map((word, i) => (
            <span 
              key={word}
              className="opacity-60 hover:opacity-100 hover:text-white transition-all cursor-default"
              style={{animation: `fadeIn 1s ease-out ${2 + i * 0.2}s both`}}
            >
              {word}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-gray-900 via-[#0a0e1a] to-gray-900">
      <div className="w-full h-screen snap-center flex items-center justify-center">
        <HeroPage />
      </div>
      <div className="w-full h-screen snap-center flex items-center justify-center">
        <GalleryPage />
      </div>
      <div className="w-full h-screen snap-center flex items-center justify-center">
        <CardsPage />
      </div>
      <div className="w-full h-screen snap-center flex items-center justify-center">
        <TeamPage />
      </div>
      <div className="w-full h-screen snap-center flex items-center justify-center">
        <ShowsPage />
      </div>
      <div className="w-full h-screen snap-center flex items-center justify-center">
        <TalentsPage />
      </div>

      {/* Scroll Indicator */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 flex flex-col gap-3 z-50">
        {pages.map((page, i) => (
          <div
            key={page}
            className="w-2 h-2 rounded-full bg-gray-600 hover:bg-white transition-colors cursor-pointer"
            title={page}
          />
        ))}
      </div>
    </div>
  );
};

export default StarClinchPrototype;