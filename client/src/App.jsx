import { useState, useEffect } from 'react';
import axios from 'axios';
import ContactCard from './components/ContactCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(`${API_URL}/api/contacts`);
      setContacts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }
    
    if (!formData.phone) tempErrors.phone = "Phone is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await axios.post(`${API_URL}/api/contacts`, formData);
      setContacts([res.data, ...contacts]);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setErrors({});
    } catch (err) {
      console.error(err);
      alert("Failed to save contact. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto">
        
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-blue-600 tracking-tight">📞 Contact Manager</h1>
          <p className="text-gray-500 mt-2">Store and manage your contacts efficiently</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-4">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 sticky top-10">
              <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                <span>➕</span> Add New Contact
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Name <span className="text-red-500">*</span></label>
                  <input 
                    type="text" name="name" 
                    value={formData.name} onChange={handleChange}
                    placeholder="Enter name..."
                    className={`w-full p-3 border rounded-lg outline-none transition-all duration-200
                      ${errors.name ? 'border-red-500 bg-red-50 focus:ring-red-200' : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'}`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">⚠️ {errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                  <input 
                    type="email" name="email" 
                    value={formData.email} onChange={handleChange}
                    placeholder="Enter email..."
                    className={`w-full p-3 border rounded-lg outline-none transition-all duration-200
                      ${errors.email ? 'border-red-500 bg-red-50 focus:ring-red-200' : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'}`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">⚠️ {errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Phone <span className="text-red-500">*</span></label>
                  <input 
                    type="text" name="phone" 
                    value={formData.phone} onChange={handleChange}
                    placeholder="Enter phone..."
                    className={`w-full p-3 border rounded-lg outline-none transition-all duration-200
                      ${errors.phone ? 'border-red-500 bg-red-50 focus:ring-red-200' : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'}`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium">⚠️ {errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
                  <textarea 
                    name="message" 
                    value={formData.message} onChange={handleChange}
                    rows="3"
                    placeholder="Optional notes..."
                    className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`w-full py-3 px-4 rounded-lg font-bold text-white shadow-md transition-all
                    ${isSubmitting 
                      ? 'bg-blue-400 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg transform active:scale-95'}`}
                >
                  {isSubmitting ? 'Saving...' : 'Save Contact'}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 min-h-[600px] flex flex-col">
              
              <div className="flex justify-between items-center mb-6 border-b pb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <span>📋</span> Your Contacts
                </h2>
                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full">
                  {contacts.length} Total
                </span>
              </div>
              
              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                    <p>Loading your contacts...</p>
                  </div>
                ) : contacts.length === 0 ? (
                  <div className="text-center py-20 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                    <p className="text-4xl mb-2">📭</p>
                    <p className="text-gray-500 font-medium">No contacts found yet.</p>
                    <p className="text-gray-400 text-sm">Fill out the form to add one!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {contacts.map((contact) => (
                      <ContactCard key={contact._id} contact={contact} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;