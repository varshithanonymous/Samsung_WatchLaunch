"use client";
import { useState, useEffect } from 'react';

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  
  const [formData, setFormData] = useState({"full_name": "", "email": "", "phone": "", "country": "", "interest_level": "", "message": ""});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleFormChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const { submitForm } = await import('../lib/supabase');
      await submitForm(formData);
      setSubmitStatus('success');
      setFormData({"full_name": "", "email": "", "phone": "", "country": "", "interest_level": "", "message": ""});
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Form error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 8000);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 border-b transition-all duration-300 ${scrolled ? 'py-3 shadow-xl' : 'py-4'}`} style={{borderColor: '#334155', background: scrolled ? '#0f172aee' : '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Samsung WatchLaunch</h1>
          </div>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#features" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Features</a>
            <a href="#contact" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Contact</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #6366f1 0%, transparent 70%)`}}>></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full animate-pulse-slow" style={{background: `radial-gradient(circle, #ec4899 0%, transparent 70%)`}}>></div>
          </div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Introducing the Samsung Watch Series 10 ⌚</h1>
            <p className="text-2xl md:text-4xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed animate-slide-up">Powered by AI. Designed for the Future. Built for You.</p>
            <div className="flex gap-6 justify-center flex-wrap animate-fade-in">
              <button className="rounded-xl px-12 py-6 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl" style={{background: '#6366f1'}}>
                Pre-Order Now →
              </button>
              <button className="rounded-xl border-2 px-12 py-6 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-300 transform hover:scale-105" style={{borderColor: '#334155'}}>
                Explore Features
              </button>
            </div>
          </div>
        </section>

        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">About Watch Series 10</h2>
              <p className="text-xl opacity-90 leading-relaxed mb-6">The Samsung Watch Series 10 is a revolutionary leap in wearable technology. Built with advanced AI, it enhances your daily life by offering unparalleled personalization, health monitoring, and connectivity—all in a sleek, modern design.</p>
              <div className="rounded-xl p-6 mb-4 transition-all duration-300 hover:scale-105" style={{background: "#1e293b"}}><div className="font-bold text-lg mb-2">🎯 Our Mission</div><p className="opacity-80">To empower individuals with cutting-edge technology that seamlessly integrates into their daily lives.</p></div>
              <div className="rounded-xl p-6 transition-all duration-300 hover:scale-105" style={{background: "#1e293b"}}><div className="font-bold text-lg mb-2">🚀 Our Vision</div><p className="opacity-80">To redefine wearable experiences through innovation and AI, making life smarter, healthier, and more connected.</p></div>
            </div>
            <div className="rounded-xl p-12 text-center animate-fade-in" style={{background: '#1e293b'}}>
              <div className="text-8xl mb-6 animate-pulse-slow">🚀</div>
              <h3 className="text-3xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-2xl text-center opacity-80 mb-12">Don't just take our word for it</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg leading-relaxed">"The Samsung Watch Series 10 has completely transformed my fitness routine with its real-time coaching and advanced health tracking!"</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{background: '#6366f1'}}>R</div>
              <div>
                <div className="font-bold text-lg">Rohit Sharma</div>
                <div className="opacity-70">Fitness Enthusiast</div>
              </div>
            </div>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg leading-relaxed">"It’s incredible how the AI in Watch Series 10 learns my habits and provides recommendations tailored just for me."</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{background: '#6366f1'}}>P</div>
              <div>
                <div className="font-bold text-lg">Priya Singh</div>
                <div className="opacity-70">Tech Blogger</div>
              </div>
            </div>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl animate-fade-in" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg leading-relaxed">"The LTE connectivity ensures I stay connected even when I’m away from my phone. A game changer for busy professionals like me!"</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl" style={{background: '#6366f1'}}>A</div>
              <div>
                <div className="font-bold text-lg">Arjun Mehta</div>
                <div className="opacity-70">Entrepreneur</div>
              </div>
            </div>
          </div>
          </div>
        </section>

        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center shadow-2xl animate-slide-up" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-2xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-2xl transition-all duration-300 transform hover:scale-110" style={{background: 'white', color: '#6366f1'}}>
                Pre-Order Now
              </button>
              <button className="rounded-xl px-10 py-5 text-xl font-bold border-2 border-white hover:bg-white hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                Learn More
              </button>
            </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-6xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-2xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12 shadow-2xl" style={{background: '#1e293b'}}>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label className="block mb-2 font-semibold text-lg">Full Name *</label>
                <input 
                  type="text"
                  name="full_name"
                  required
                  value={formData.full_name}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}}
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-lg">Email Address *</label>
                <input 
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-lg">Phone Number *</label>
                <input 
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}}
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-lg">Country *</label>
                <select 
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}} >
                  <option value="">Select...</option>
                  <option value="India">India</option><option value="USA">USA</option><option value="UK">UK</option><option value="Australia">Australia</option><option value="Others">Others</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold text-lg">Interest Level</label>
                <select 
                  name="interest_level"
                  
                  value={formData.interest_level}
                  onChange={handleFormChange}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}} >
                  <option value="">Select...</option>
                  <option value="Very Interested">Very Interested</option><option value="Somewhat Interested">Somewhat Interested</option><option value="Just Curious">Just Curious</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold text-lg">Message</label>
                <textarea 
                  name="message"
                  
                  value={formData.message}
                  onChange={handleFormChange}
                  rows="4"
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border focus:border-2 focus:outline-none transition-all" 
                  style={{borderColor: '#334155'}}
                  placeholder="Share your thoughts or questions"
                ></textarea>
              </div>
              
              {submitStatus === 'success' && (
                <div className="rounded-lg p-4 text-center font-semibold animate-fade-in" style={{background: '#10b981', color: 'white'}}>
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="rounded-lg p-4 text-center font-semibold animate-fade-in" style={{background: '#ef4444', color: 'white'}}>
                  ✗ Error sending message. Please try again.
                </div>
              )}
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full rounded-lg px-8 py-4 text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed" 
                style={{background: '#6366f1'}}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-2xl mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Samsung WatchLaunch</h3>
              <p className="opacity-70 text-lg">Built with AI</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Contact</h4>
              <p className="opacity-70 mb-2">contact@samsungwatchlaunch.com</p>
              <p className="opacity-70">+91 98765 43210</p>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">Twitter</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition-all duration-300 hover:scale-110">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p className="text-lg">© 2024 Samsung WatchLaunch • Built with AI • Powered by Supabase</p>
          </div>
        </div>
      </footer>
    </div>
  );
}