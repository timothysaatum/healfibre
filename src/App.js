import React, { useState } from 'react';
import { Leaf, Heart, Users, Mail, Phone, MapPin, ArrowRight, Check } from 'lucide-react';

export default function HealFibreWebsite() {
  const [currentPage, setCurrentPage] = useState('home');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const NavBar = () => (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Leaf className="text-green-600" size={32} />
            <span className="text-2xl font-bold text-gray-800">HealFibre</span>
          </div>
          <div className="flex space-x-8">
            <button onClick={() => setCurrentPage('home')} className={`${currentPage === 'home' ? 'text-green-600' : 'text-gray-600'} hover:text-green-600 transition font-medium`}>Home</button>
            <button onClick={() => setCurrentPage('about')} className={`${currentPage === 'about' ? 'text-green-600' : 'text-gray-600'} hover:text-green-600 transition font-medium`}>About</button>
            <button onClick={() => setCurrentPage('contact')} className={`${currentPage === 'contact' ? 'text-green-600' : 'text-gray-600'} hover:text-green-600 transition font-medium`}>Contact</button>
          </div>
        </div>
      </div>
    </nav>
  );

  const HomePage = () => (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 to-emerald-100 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Transforming Pineapple Leaves into <span className="text-green-600">Life-Saving Gauze</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Sustainable medical solutions that empower rural women in Ghana while providing affordable healthcare products.
              </p>
              <button onClick={() => setCurrentPage('about')} className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition flex items-center space-x-2 text-lg font-medium">
                <span>Learn Our Story</span>
                <ArrowRight size={20} />
              </button>
            </div>
            <div className="relative">
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <Leaf className="text-green-600 mb-4" size={64} />
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Our Mission</h3>
                <p className="text-gray-600">Converting agricultural waste into premium medical gauze while creating sustainable livelihoods for women in rural Ghanaian communities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Triple Impact</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl hover:shadow-lg transition">
              <Heart className="text-green-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Affordable Healthcare</h3>
              <p className="text-gray-600">Making medical gauze accessible to communities that need it most through sustainable production methods.</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl hover:shadow-lg transition">
              <Users className="text-green-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Women Empowerment</h3>
              <p className="text-gray-600">Creating meaningful employment opportunities for women in rural Ghana, fostering economic independence.</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl hover:shadow-lg transition">
              <Leaf className="text-green-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Environmental Sustainability</h3>
              <p className="text-gray-600">Transforming agricultural waste into valuable medical products, reducing environmental impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-xl">Sustainable Materials</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-xl">Women Supported</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50%</div>
              <div className="text-xl">Cost Reduction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Make a Difference?</h2>
          <p className="text-xl text-gray-700 mb-8">Join us in revolutionizing healthcare while empowering communities.</p>
          <button onClick={() => setCurrentPage('contact')} className="bg-green-600 text-white px-10 py-4 rounded-lg hover:bg-green-700 transition text-lg font-medium">
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );

  const AboutPage = () => (
    <div className="pt-20">
      {/* About Hero */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">About HealFibre</h1>
          <p className="text-xl text-gray-700 max-w-3xl">We're on a mission to revolutionize medical supplies while creating sustainable opportunities for women in rural Ghana.</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                HealFibre was born from a simple yet powerful observation: pineapple leaves, often discarded as agricultural waste, contain strong natural fibers perfect for medical applications. Meanwhile, rural communities in Ghana faced two critical challenges—limited access to affordable medical supplies and insufficient employment opportunities for women.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We saw an opportunity to address both challenges simultaneously. By processing pineapple leaves into high-quality medical gauze, we create affordable healthcare products while providing dignified employment to women in rural communities.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, HealFibre represents more than a business—it's a movement toward sustainable healthcare, women's empowerment, and environmental responsibility.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Process</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Check className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Sustainable Sourcing</h3>
                    <p className="text-gray-600">We collect pineapple leaves from local farms, transforming waste into valuable resources.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Check className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Fiber Extraction</h3>
                    <p className="text-gray-600">Our trained team processes leaves to extract premium natural fibers suitable for medical use.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Check className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Quality Production</h3>
                    <p className="text-gray-600">We manufacture medical-grade gauze that meets international safety standards.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Check className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Community Distribution</h3>
                    <p className="text-gray-600">Our affordable products reach healthcare facilities and communities across Ghana.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Compassion</h3>
              <p className="text-gray-600">Putting people's health and wellbeing first in everything we do.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Sustainability</h3>
              <p className="text-gray-600">Building solutions that benefit both people and planet.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Empowerment</h3>
              <p className="text-gray-600">Creating opportunities for women to thrive economically.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Quality</h3>
              <p className="text-gray-600">Maintaining the highest standards in all our products.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const ContactPage = () => (
    <div className="pt-20">
      {/* Contact Hero */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">We'd love to hear from you. Whether you're interested in our products, partnerships, or want to learn more about our mission.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none transition resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition font-medium text-lg"
                >
                  Send Message
                </button>
                {formSubmitted && (
                  <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
                    Thank you! We'll get back to you soon.
                  </div>
                )}
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <MapPin className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Our Location</h3>
                    <p className="text-gray-600">Kumasi, Ashanti Region<br />Ghana, West Africa</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Mail className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Email Us</h3>
                    <p className="text-gray-600">info@healfibre.com<br />partnerships@healfibre.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Phone className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Call Us</h3>
                    <p className="text-gray-600">+233 XX XXX XXXX<br />Mon-Fri, 8am-5pm GMT</p>
                  </div>
                </div>
              </div>

              {/* Partnership CTA */}
              <div className="mt-12 bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Interested in Partnership?</h3>
                <p className="text-gray-700 mb-4">We're always looking for organizations that share our vision of sustainable healthcare and community empowerment.</p>
                <button className="text-green-600 font-semibold hover:text-green-700 transition flex items-center space-x-2">
                  <span>Learn about partnerships</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="text-green-500" size={28} />
                <span className="text-2xl font-bold">HealFibre</span>
              </div>
              <p className="text-gray-400">Transforming lives through sustainable medical solutions.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <button onClick={() => setCurrentPage('home')} className="block text-gray-400 hover:text-white transition">Home</button>
                <button onClick={() => setCurrentPage('about')} className="block text-gray-400 hover:text-white transition">About</button>
                <button onClick={() => setCurrentPage('contact')} className="block text-gray-400 hover:text-white transition">Contact</button>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
              <p className="text-gray-400 mb-2">info@healfibre.com</p>
              <p className="text-gray-400">Kumasi, Ghana</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 HealFibre. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}