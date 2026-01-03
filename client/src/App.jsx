import { useState, useEffect } from 'react';
import axios from 'axios';
import ContactCard from './components/ContactCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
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

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;

    try {
      await axios.delete(`${API_URL}/api/contacts/${id}`);
      setContacts(contacts.filter(contact => contact._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete contact");
    }
  };

  const filteredContacts = contacts.filter(contact => 
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen p-4 font-sans text-gray-800 bg-gray-50 md:p-10">
      <div className="max-w-6xl mx-auto">
        
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-blue-600">📞 Contact Manager</h1>
          <p className="mt-2 text-gray-500">Store and manage your contacts efficiently</p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          <div className="lg:col-span-4">
            <div className="sticky p-6 bg-white border border-gray-100 shadow-lg rounded-xl top-10">
              <h2 className="flex items-center gap-2 mb-5 text-xl font-bold">
                <span>➕</span> Add New Contact
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                  <label className="block mb-1 text-sm font-semibold text-gray-700">Name <span className="text-red-500">*</span></label>
                  <input 
                    type="text" name="name" 
                    value={formData.name} onChange={handleChange}
                    placeholder="Enter name..."
                    className={`w-full p-3 border rounded-lg outline-none transition-all duration-200
                      ${errors.name ? 'border-red-500 bg-red-50 focus:ring-red-200' : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'}`}
                  />
                  {errors.name && <p className="mt-1 text-xs font-medium text-red-500">⚠️ {errors.name}</p>}
                </div>

                <div>
                  <label className="block mb-1 text-sm font-semibold text-gray-700">Email <span className="text-red-500">*</span></label>
                  <input 
                    type="email" name="email" 
                    value={formData.email} onChange={handleChange}
                    placeholder="Enter email..."
                    className={`w-full p-3 border rounded-lg outline-none transition-all duration-200
                      ${errors.email ? 'border-red-500 bg-red-50 focus:ring-red-200' : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'}`}
                  />
                  {errors.email && <p className="mt-1 text-xs font-medium text-red-500">⚠️ {errors.email}</p>}
                </div>

                <div>
                  <label className="block mb-1 text-sm font-semibold text-gray-700">Phone <span className="text-red-500">*</span></label>
                  <input 
                    type="text" name="phone" 
                    value={formData.phone} onChange={handleChange}
                    placeholder="Enter phone..."
                    className={`w-full p-3 border rounded-lg outline-none transition-all duration-200
                      ${errors.phone ? 'border-red-500 bg-red-50 focus:ring-red-200' : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'}`}
                  />
                  {errors.phone && <p className="mt-1 text-xs font-medium text-red-500">⚠️ {errors.phone}</p>}
                </div>

                <div>
                  <label className="block mb-1 text-sm font-semibold text-gray-700">Message</label>
                  <textarea 
                    name="message" 
                    value={formData.message} onChange={handleChange}
                    rows="3"
                    placeholder="Optional notes..."
                    className="w-full p-3 transition-all border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
              
              <div className="flex items-center justify-between pb-4 mb-6 border-b">
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <span>📋</span> Your Contacts
                </h2>
                <span className="px-3 py-1 text-xs font-bold text-blue-800 bg-blue-100 rounded-full">
                  {filteredContacts.length} Found
                </span>
              </div>

              <div className="mb-4">
                <input 
                  type="text"
                  placeholder="🔍 Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="flex-1 pr-2 overflow-y-auto custom-scrollbar">
                
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                    <div className="w-12 h-12 mb-4 border-b-2 border-blue-600 rounded-full animate-spin"></div>
                    <p>Loading your contacts...</p>
                  </div>
                ) : filteredContacts.length === 0 ? (
                  <div className="py-20 text-center border-2 border-gray-200 border-dashed rounded-lg bg-gray-50">
                    <p className="mb-2 text-4xl">🔍</p>
                    <p className="font-medium text-gray-500">No contacts match your search.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {filteredContacts.map((contact) => (
                      <ContactCard 
                        key={contact._id} 
                        contact={contact} 
                        onDelete={handleDelete} 
                      />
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