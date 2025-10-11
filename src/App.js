import React, { useState, useEffect } from "react";
import {
  Leaf,
  Heart,
  Users,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Check,
  Camera,
  Upload,
  Trash2,
  LogOut,
  Lock,
} from "lucide-react";
import { Cloudinary } from "@cloudinary/url-gen";
import { auto } from "@cloudinary/url-gen/actions/resize";
import { autoGravity } from "@cloudinary/url-gen/qualifiers/gravity";
import { AdvancedImage } from "@cloudinary/react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export default function HealFibreWebsite() {
  const [currentPage, setCurrentPage] = useState("home");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Admin states
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminToken, setAdminToken] = useState(
    localStorage.getItem("adminToken")
  );
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [uploadData, setUploadData] = useState({
    title: "",
    description: "",
    category: "process",
    file: null,
  });

  // Initialize Cloudinary
  const cld = new Cloudinary({
    cloud: {
      cloudName: process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || "dhb65pvec",
    },
  });

  // Check admin status on mount
  useEffect(() => {
    if (adminToken) {
      setIsAdmin(true);
    }
  }, [adminToken]);

  // Fetch gallery images
  useEffect(() => {
    fetchGalleryImages();
  }, []);

  const fetchGalleryImages = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/gallery`);
      setGalleryImages(response.data);
    } catch (error) {
      console.error("Error fetching gallery:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post(`${API_URL}/gallery/contact`, formData);
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 3000);
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  // Admin login
  const handleAdminLogin = async () => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, loginData);
      localStorage.setItem("adminToken", response.data.token);
      setAdminToken(response.data.token);
      setIsAdmin(true);
      setCurrentPage("admin");
      setLoginData({ username: "", password: "" });
    } catch (error) {
      alert("Invalid credentials");
      console.error("Login error:", error);
    }
  };

  // Admin logout
  const handleAdminLogout = () => {
    localStorage.removeItem("adminToken");
    setAdminToken(null);
    setIsAdmin(false);
    setCurrentPage("home");
  };

  // Upload image
  const handleImageUpload = async () => {
    if (!uploadData.file) {
      alert("Please select a file");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("image", uploadData.file);
      formData.append("title", uploadData.title);
      formData.append("description", uploadData.description);
      formData.append("category", uploadData.category);

      await axios.post(`${API_URL}/gallery/upload`, formData, {
        headers: {
          Authorization: `Bearer ${adminToken}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Image uploaded successfully!");
      setUploadData({
        title: "",
        description: "",
        category: "process",
        file: null,
      });
      fetchGalleryImages();
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload image");
    } finally {
      setLoading(false);
    }
  };

  // Delete image
  const handleDeleteImage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;

    try {
      await axios.delete(`${API_URL}/gallery/${id}`, {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      alert("Image deleted successfully!");
      fetchGalleryImages();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete image");
    }
  };

  const NavBar = () => (
    <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => setCurrentPage("home")}
          >
            <Leaf className="text-green-600" size={32} />
            <span className="text-2xl font-bold text-gray-800">HealFibre</span>
          </div>
          <div className="flex items-center space-x-8">
            <button
              onClick={() => setCurrentPage("home")}
              className={`${
                currentPage === "home" ? "text-green-600" : "text-gray-600"
              } hover:text-green-600 transition font-medium`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage("about")}
              className={`${
                currentPage === "about" ? "text-green-600" : "text-gray-600"
              } hover:text-green-600 transition font-medium`}
            >
              About
            </button>
            <button
              onClick={() => setCurrentPage("gallery")}
              className={`${
                currentPage === "gallery" ? "text-green-600" : "text-gray-600"
              } hover:text-green-600 transition font-medium`}
            >
              Gallery
            </button>
            <button
              onClick={() => setCurrentPage("contact")}
              className={`${
                currentPage === "contact" ? "text-green-600" : "text-gray-600"
              } hover:text-green-600 transition font-medium`}
            >
              Contact
            </button>
            {isAdmin ? (
              <>
                <button
                  onClick={() => setCurrentPage("admin")}
                  className={`${
                    currentPage === "admin" ? "text-green-600" : "text-gray-600"
                  } hover:text-green-600 transition font-medium`}
                >
                  Admin
                </button>
                <button
                  onClick={handleAdminLogout}
                  className="text-red-600 hover:text-red-700 transition font-medium flex items-center space-x-1"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => setCurrentPage("login")}
                className="text-gray-600 hover:text-green-600 transition font-medium flex items-center space-x-1"
              >
                <Lock size={16} />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );

  const HomePage = () => (
    <div className="pt-20">
      <section className="relative bg-gradient-to-br from-green-50 to-emerald-100 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Transforming Pineapple Leaves into{" "}
                <span className="text-green-600">Life-Saving Gauze</span>
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Sustainable medical solutions that empower rural women in Ghana
                while providing affordable healthcare products.
              </p>
              <button
                onClick={() => setCurrentPage("about")}
                className="bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition flex items-center space-x-2 text-lg font-medium"
              >
                <span>Learn Our Story</span>
                <ArrowRight size={20} />
              </button>
            </div>
            <div className="relative">
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <Leaf className="text-green-600 mb-4" size={64} />
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Our Mission
                </h3>
                <p className="text-gray-600">
                  Converting agricultural waste into premium medical gauze while
                  creating sustainable livelihoods for women in rural Ghanaian
                  communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Our Triple Impact
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl hover:shadow-lg transition">
              <Heart className="text-green-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Affordable Healthcare
              </h3>
              <p className="text-gray-600">
                Making medical gauze accessible to communities that need it most
                through sustainable production methods.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl hover:shadow-lg transition">
              <Users className="text-green-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Women Empowerment
              </h3>
              <p className="text-gray-600">
                Creating meaningful employment opportunities for women in rural
                Ghana, fostering economic independence.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl hover:shadow-lg transition">
              <Leaf className="text-green-600 mb-4" size={48} />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Environmental Sustainability
              </h3>
              <p className="text-gray-600">
                Transforming agricultural waste into valuable medical products,
                reducing environmental impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-xl">Sustainable Materials</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-xl">Women Supported</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50%</div>
              <div className="text-xl">Cost Reduction</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Join us in revolutionizing healthcare while empowering communities.
          </p>
          <button
            onClick={() => setCurrentPage("contact")}
            className="bg-green-600 text-white px-10 py-4 rounded-lg hover:bg-green-700 transition text-lg font-medium"
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );

  const AboutPage = () => (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About HealFibre
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl">
            We're on a mission to revolutionize medical supplies while creating
            sustainable opportunities for women in rural Ghana.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                HealFibre was born from a simple yet powerful observation:
                pineapple leaves, often discarded as agricultural waste, contain
                strong natural fibers perfect for medical applications.
                Meanwhile, rural communities in Ghana faced two critical
                challenges—limited access to affordable medical supplies and
                insufficient employment opportunities for women.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We saw an opportunity to address both challenges simultaneously.
                By processing pineapple leaves into high-quality medical gauze,
                we create affordable healthcare products while providing
                dignified employment to women in rural communities.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, HealFibre represents more than a business—it's a movement
                toward sustainable healthcare, women's empowerment, and
                environmental responsibility.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Our Process
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Check className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Sustainable Sourcing
                    </h3>
                    <p className="text-gray-600">
                      We collect pineapple leaves from local farms, transforming
                      waste into valuable resources.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Check className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Fiber Extraction
                    </h3>
                    <p className="text-gray-600">
                      Our trained team processes leaves to extract premium
                      natural fibers suitable for medical use.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Check className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Quality Production
                    </h3>
                    <p className="text-gray-600">
                      We manufacture medical-grade gauze that meets
                      international safety standards.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Check className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Community Distribution
                    </h3>
                    <p className="text-gray-600">
                      Our affordable products reach healthcare facilities and
                      communities across Ghana.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Compassion
              </h3>
              <p className="text-gray-600">
                Putting people's health and wellbeing first in everything we do.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Sustainability
              </h3>
              <p className="text-gray-600">
                Building solutions that benefit both people and planet.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Empowerment
              </h3>
              <p className="text-gray-600">
                Creating opportunities for women to thrive economically.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="text-green-600" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Quality</h3>
              <p className="text-gray-600">
                Maintaining the highest standards in all our products.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const GalleryPage = () => {
    const getCloudinaryImage = (cloudinaryId) => {
      return cld
        .image(cloudinaryId)
        .format("auto")
        .quality("auto")
        .resize(auto().gravity(autoGravity()).width(400).height(400));
    };

    return (
      <div className="pt-20">
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center mb-6">
              <Camera className="text-green-600 mr-3" size={48} />
              <h1 className="text-5xl font-bold text-gray-900">Our Gallery</h1>
            </div>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Witness the transformation from pineapple leaves to life-saving
              medical gauze, and see the impact we're making in rural
              communities.
            </p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="text-gray-600">Loading gallery...</div>
              </div>
            ) : galleryImages.length === 0 ? (
              <div className="text-center py-12">
                <Camera className="mx-auto text-gray-400 mb-4" size={64} />
                <p className="text-gray-600 text-xl">
                  No images yet. Check back soon!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {galleryImages.map((item) => (
                  <div
                    key={item.id}
                    className="relative group cursor-pointer overflow-hidden rounded-xl shadow-md hover:shadow-2xl transition-all duration-300"
                  >
                    <div
                      className="aspect-square"
                      onClick={() => setSelectedImage(item)}
                    >
                      <AdvancedImage
                        cldImg={getCloudinaryImage(item.cloudinary_id)}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <p className="font-semibold">{item.title}</p>
                        {item.description && (
                          <p className="text-sm text-gray-200 mt-1">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                    {isAdmin && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteImage(item.id);
                        }}
                        className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Our Work in Action
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Leaf className="text-green-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Raw Materials
                </h3>
                <p className="text-gray-600">
                  Pineapple leaves collected from local farms, ready for
                  processing into medical-grade fibers.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Users className="text-green-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Our Team
                </h3>
                <p className="text-gray-600">
                  Women from rural communities working together to create
                  sustainable medical solutions.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <Heart className="text-green-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  Final Products
                </h3>
                <p className="text-gray-600">
                  High-quality medical gauze ready to serve healthcare
                  facilities across Ghana.
                </p>
              </div>
            </div>
          </div>
        </section>

        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-screen">
              <button
                className="absolute -top-12 right-0 text-white text-4xl hover:text-green-400 transition"
                onClick={() => setSelectedImage(null)}
              >
                ×
              </button>
              <AdvancedImage
                cldImg={cld
                  .image(selectedImage.cloudinary_id)
                  .format("auto")
                  .quality("auto")
                  .resize(auto().gravity(autoGravity()).width(1200))}
                className="max-w-full max-h-screen rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">
                  {selectedImage.title}
                </h3>
                {selectedImage.description && (
                  <p className="text-gray-200">{selectedImage.description}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const AdminLoginPage = () => (
    <div className="pt-20 min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <Lock className="mx-auto text-green-600 mb-4" size={48} />
          <h2 className="text-3xl font-bold text-gray-900">Admin Login</h2>
          <p className="text-gray-600 mt-2">
            Enter your credentials to access the admin panel
          </p>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Username
            </label>
            <input
              type="text"
              value={loginData.username}
              onChange={(e) =>
                setLoginData({ ...loginData, username: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
              placeholder="Enter username"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
              placeholder="Enter password"
            />
          </div>
          <button
            onClick={handleAdminLogin}
            className="w-full bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition font-medium text-lg"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );

  const AdminPanel = () => (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">Admin Panel</h1>
          <p className="text-xl text-gray-700">
            Manage your gallery images and content
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Upload className="mr-3 text-green-600" size={32} />
              Upload New Image
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Image Title
                </label>
                <input
                  type="text"
                  value={uploadData.title}
                  onChange={(e) =>
                    setUploadData({ ...uploadData, title: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                  placeholder="e.g., Women Processing Pineapple Leaves"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Description
                </label>
                <textarea
                  value={uploadData.description}
                  onChange={(e) =>
                    setUploadData({
                      ...uploadData,
                      description: e.target.value,
                    })
                  }
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none resize-none"
                  placeholder="Brief description of the image"
                ></textarea>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Category
                </label>
                <select
                  value={uploadData.category}
                  onChange={(e) =>
                    setUploadData({ ...uploadData, category: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                >
                  <option value="process">Process</option>
                  <option value="team">Team</option>
                  <option value="product">Product</option>
                  <option value="community">Community</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Select Image
                </label>
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) =>
                    setUploadData({ ...uploadData, file: e.target.files[0] })
                  }
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-600 focus:border-transparent outline-none"
                />
                {uploadData.file && (
                  <p className="mt-2 text-sm text-gray-600">
                    Selected: {uploadData.file.name}
                  </p>
                )}
              </div>
              <button
                onClick={handleImageUpload}
                disabled={loading}
                className="w-full bg-green-600 text-white px-8 py-4 rounded-lg hover:bg-green-700 transition font-medium text-lg disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <span>Uploading...</span>
                ) : (
                  <>
                    <Upload className="mr-2" size={20} />
                    Upload Image
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Manage Gallery
            </h2>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <p className="text-gray-600 mb-4">
                Total Images: {galleryImages.length}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {galleryImages.map((item) => (
                  <div key={item.id} className="relative group">
                    <img
                      src={item.cloudinary_url}
                      alt={item.title}
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                      <button
                        onClick={() => handleDeleteImage(item.id)}
                        className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    <p className="text-sm text-gray-700 mt-2 font-medium truncate">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const ContactPage = () => (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-green-50 to-emerald-100 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            We'd love to hear from you. Whether you're interested in our
            products, partnerships, or want to learn more about our mission.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Your Name
                  </label>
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
                  <label className="block text-gray-700 font-medium mb-2">
                    Email Address
                  </label>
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
                  <label className="block text-gray-700 font-medium mb-2">
                    Message
                  </label>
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

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Contact Information
              </h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <MapPin className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Our Location
                    </h3>
                    <p className="text-gray-600">
                      Tamale, Northern Region
                      <br />
                      Ghana, West Africa
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Mail className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Email Us
                    </h3>
                    <p className="text-gray-600">
                      info@healfibre.com
                      <br />
                      partnerships@healfibre.com
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Phone className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      Call Us
                    </h3>
                    <p className="text-gray-600">
                      +233 59 443 8287
                      <br />
                      Mon-Fri, 8am-5pm GMT
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Interested in Partnership?
                </h3>
                <p className="text-gray-700 mb-4">
                  We're always looking for organizations that share our vision
                  of sustainable healthcare and community empowerment.
                </p>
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
      {currentPage === "home" && <HomePage />}
      {currentPage === "about" && <AboutPage />}
      {currentPage === "gallery" && <GalleryPage />}
      {currentPage === "contact" && <ContactPage />}
      {currentPage === "login" && <AdminLoginPage />}
      {currentPage === "admin" && isAdmin && <AdminPanel />}

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="text-green-500" size={28} />
                <span className="text-2xl font-bold">HealFibre</span>
              </div>
              <p className="text-gray-400">
                Transforming lives through sustainable medical solutions.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setCurrentPage("home")}
                  className="block text-gray-400 hover:text-white transition"
                >
                  Home
                </button>
                <button
                  onClick={() => setCurrentPage("about")}
                  className="block text-gray-400 hover:text-white transition"
                >
                  About
                </button>
                <button
                  onClick={() => setCurrentPage("gallery")}
                  className="block text-gray-400 hover:text-white transition"
                >
                  Gallery
                </button>
                <button
                  onClick={() => setCurrentPage("contact")}
                  className="block text-gray-400 hover:text-white transition"
                >
                  Contact
                </button>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
              <p className="text-gray-400 mb-2">info@healfibre.com</p>
              <p className="text-gray-400">Tamale, Ghana</p>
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
