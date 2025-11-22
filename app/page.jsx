"use client";
import React from 'react';

export default function Page() {
  const [scrolled, setScrolled] = React.useState(false);
  
  const [formData, setFormData] = React.useState({"name": "", "email": "", "phone": "", "product_interest": "", "quantity": "", "delivery_date": "", "delivery_time": "", "message": ""});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState(null);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const { submitForm } = await import('../lib/supabase');
      await submitForm(formData);
      setSubmitStatus('success');
      setFormData({"name": "", "email": "", "phone": "", "product_interest": "", "quantity": "", "delivery_date": "", "delivery_time": "", "message": ""});
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 border-b transition-all ${scrolled ? 'py-3' : 'py-4'}`} style={{borderColor: '#334155', background: '#0f172aee'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{color: '#6366f1'}}>
            chapathi
          </h1>
          <button className="px-6 py-2 rounded-lg font-semibold" style={{background: '#6366f1'}}>
            Get Started
          </button>
        </div>
      </nav>

      <main className="pt-20">
        
        <section className="text-center py-32 px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">Fresh, Homemade Chapathis Delivered Daily 🌾</h1>
          <p className="text-2xl opacity-90 mb-10 max-w-3xl mx-auto">Enjoy soft, authentic chapathis made with premium ingredients, tailored to your taste, delivered right to your doorstep.</p>
          <div className="flex gap-4 justify-center">
            <button className="px-10 py-4 text-xl font-bold rounded-xl" style={{{background: '#6366f1'}}}>
              Order Now
            </button>
            <button className="px-10 py-4 text-xl font-semibold rounded-xl border-2" style={{{borderColor: '#334155'}}}>
              Learn More
            </button>
          </div>
        </section>

        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🍞</div>
            <h3 className="text-2xl font-bold mb-3">Authentic Taste Guaranteed</h3>
            <p className="opacity-80">Crafted using traditional recipes for soft, flavorful chapathis just like home.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🌾</div>
            <h3 className="text-2xl font-bold mb-3">Premium Ingredients</h3>
            <p className="opacity-80">Made with whole wheat flour and zero preservatives for a healthier option.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold mb-3">Customizable Options</h3>
            <p className="opacity-80">Choose your flavor, size, and dietary preferences such as gluten-free or low-carb.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-2xl font-bold mb-3">Fast & Reliable Delivery</h3>
            <p className="opacity-80">Get your chapathis delivered fresh to your doorstep, ready to serve.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-2xl font-bold mb-3">Quality You Can Trust</h3>
            <p className="opacity-80">Each chapathi is made fresh daily to ensure unmatched quality and taste.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">⏳</div>
            <h3 className="text-2xl font-bold mb-3">Time-Saving Convenience</h3>
            <p className="opacity-80">Skip the kneading and rolling—our chapathis free up your time for what matters most.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="text-2xl font-bold mb-3">Homemade with Love</h3>
            <p className="opacity-80">Every chapathi is handcrafted with care, reflecting the warmth of home cooking.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🌱</div>
            <h3 className="text-2xl font-bold mb-3">Eco-Friendly Packaging</h3>
            <p className="opacity-80">Delivered in sustainable, eco-friendly packaging to reduce environmental impact.</p>
          </div>
          </div>
        </section>

        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">Testimonials</h2>
          <div className="grid md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic">"Chapathi has made my life so much easier! The freshness and taste remind me of my mom’s cooking. Highly recommend!"</p>
            <div className="font-bold">Aditi Sharma</div>
            <div className="opacity-70">Busy Professional</div>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic">"The best chapathis I’ve ever had outside my home. The quality is outstanding, and the delivery is super reliable."</p>
            <div className="font-bold">Rohan Patel</div>
            <div className="opacity-70">Food Enthusiast</div>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic">"I love the convenience and the authentic taste. Chapathi is my go-to for quick, healthy dinners for my family."</p>
            <div className="font-bold">Neha Gupta</div>
            <div className="opacity-70">Homemaker</div>
          </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-10" style={{background: '#1e293b'}}>
            <form onSubmit={{handleSubmit}} className="space-y-6">
              
              <div>
                <label className="block mb-2 font-semibold">Full Name *</label>
                <input 
                  type="text"
                  name="name"
                  required
                  value={{formData.name}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Email Address *</label>
                <input 
                  type="email"
                  name="email"
                  required
                  value={{formData.email}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Phone Number *</label>
                <input 
                  type="tel"
                  name="phone"
                  required
                  value={{formData.phone}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Chapathi Type *</label>
                <select 
                  name="product_interest"
                  required
                  value={{formData.product_interest}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}>
                  <option value="">Select...</option>
                  <option value="Plain Chapathi">Plain Chapathi</option><option value="Whole Wheat Chapathi">Whole Wheat Chapathi</option><option value="Multigrain Chapathi">Multigrain Chapathi</option><option value="Gluten-Free Chapathi">Gluten-Free Chapathi</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Quantity *</label>
                <input 
                  type="number"
                  name="quantity"
                  required
                  value={{formData.quantity}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter quantity (e.g., 10)"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Delivery Date *</label>
                <input 
                  type="date"
                  name="delivery_date"
                  required
                  value={{formData.delivery_date}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Select delivery date"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Preferred Delivery Time *</label>
                <input 
                  type="text"
                  name="delivery_time"
                  required
                  value={{formData.delivery_time}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Select delivery time"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Special Instructions</label>
                <textarea 
                  name="message"
                  
                  value={{formData.message}}
                  onChange={{handleFormChange}}
                  rows="4"
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter any special requests"
                ></textarea>
              </div>
              
              {{submitStatus === 'success' && (
                <div className="rounded-lg p-4 text-center font-semibold" style={{{background: '#10b981', color: 'white'}}}>
                  ✓ Message sent successfully!
                </div>
              )}}
              
              {{submitStatus === 'error' && (
                <div className="rounded-lg p-4 text-center font-semibold" style={{{background: '#ef4444', color: 'white'}}}>
                  ✗ Error sending message. Please try again.
                </div>
              )}}
              
              <button 
                type="submit" 
                disabled={{isSubmitting}}
                className="w-full rounded-lg px-8 py-4 font-bold disabled:opacity-50"
                style={{{background: '#6366f1'}}}>
                {{isSubmitting ? 'Submitting...' : 'Submit'}}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-8" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6 text-center opacity-70">
          <p>© 2024 chapathi • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}