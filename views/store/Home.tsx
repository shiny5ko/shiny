
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles, ShieldCheck, Heart } from 'lucide-react';
import { useStore } from '../../store';

const Home: React.FC = () => {
  const { products } = useStore();
  const featured = products.filter(p => p.isFeatured).slice(0, 3);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/1920/1080?random=10" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-center items-start text-white">
          <span className="text-amber-400 font-semibold tracking-widest uppercase mb-4 animate-fade-in">Maison de Beauté</span>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 max-w-4xl luxury-font leading-tight">
            Refining the Art of <br /> Radiant Beauty.
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl font-light">
            Discover our curated collection of luxury essentials, designed for the modern individual who demands nothing but the finest.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/shop" 
              className="px-10 py-4 bg-amber-500 text-white rounded-full text-lg font-semibold hover:bg-amber-600 transition-all flex items-center group"
            >
              Shop Collection <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
            <Link 
              to="/shop?category=Skincare" 
              className="px-10 py-4 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full text-lg font-semibold hover:bg-white/30 transition-all"
            >
              The Elixir Series
            </Link>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-black text-white py-8">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-20 uppercase tracking-[0.2em] text-[10px] font-bold">
          <div className="flex items-center"><Sparkles className="w-4 h-4 mr-2 text-amber-500" /> Premium Quality</div>
          <div className="flex items-center"><ShieldCheck className="w-4 h-4 mr-2 text-amber-500" /> Ethically Sourced</div>
          <div className="flex items-center"><Star className="w-4 h-4 mr-2 text-amber-500" /> Global Shipping</div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold luxury-font mb-4">The Curated Edit</h2>
              <p className="text-gray-500 max-w-lg">Hand-selected pieces chosen for their exceptional quality and timeless appeal.</p>
            </div>
            <Link to="/shop" className="text-amber-600 font-semibold flex items-center border-b border-amber-600 pb-1 mt-6 md:mt-0">
              View All Products <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featured.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="group">
                <div className="relative overflow-hidden rounded-2xl mb-6 aspect-square bg-gray-100">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur rounded-full p-2 opacity-0 group-hover:opacity-100 transition">
                    <Heart className="w-5 h-5 text-gray-400" />
                  </div>
                  {product.isFeatured && (
                    <div className="absolute top-4 left-4 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      Bestseller
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-1">{product.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{product.category}</p>
                <p className="text-lg font-semibold">${product.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-stone-50 overflow-hidden">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://picsum.photos/800/1000?random=11" 
              alt="Model" 
              className="rounded-3xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-amber-100 rounded-full -z-0"></div>
          </div>
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-bold luxury-font leading-tight">Beyond Beauty, <br /> A Statement.</h2>
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              Shiny was founded on the belief that beauty should be uncompromising. We don't just sell products; we offer experiences that empower, inspire, and elevate. From our sustainably sourced materials to our meticulous formulations, every detail is a reflection of our commitment to excellence.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold gold-text luxury-font">100%</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest mt-1">Cruelty Free</p>
              </div>
              <div>
                <p className="text-3xl font-bold gold-text luxury-font">24/7</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest mt-1">Expert Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 bg-amber-900 rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 luxury-font relative z-10">Join the Inner Circle</h2>
          <p className="text-xl text-amber-200 mb-12 max-w-2xl mx-auto font-light relative z-10">
            Subscribe to our newsletter for exclusive access to new releases, limited-edition collections, and refined beauty insights.
          </p>
          <div className="flex flex-col sm:flex-row justify-center max-w-md mx-auto relative z-10">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-white/10 border border-amber-700/50 rounded-full px-8 py-4 mb-4 sm:mb-0 sm:mr-4 flex-grow focus:outline-none focus:ring-2 focus:ring-amber-500 text-white placeholder-amber-200/50"
            />
            <button className="bg-amber-500 text-white font-bold py-4 px-10 rounded-full hover:bg-amber-600 transition whitespace-nowrap">
              Sign Up
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
