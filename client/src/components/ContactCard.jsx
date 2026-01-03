// client/src/components/ContactCard.jsx

const ContactCard = ({ contact }) => {
  return (
    <div className="group p-5 bg-white border border-gray-100 rounded-xl hover:shadow-md hover:border-blue-200 transition-all duration-200 relative overflow-hidden">
      {/* Decorative left border on hover */}
      <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <h3 className="font-bold text-lg text-gray-800 mb-1">{contact.name}</h3>
      
      <div className="space-y-2 mt-3">
        {/* Email Row */}
        <div className="flex items-center text-sm text-gray-600">
          <span className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center mr-3 text-blue-500">📧</span>
          <span className="truncate" title={contact.email}>{contact.email}</span>
        </div>
        
        {/* Phone Row */}
        <div className="flex items-center text-sm text-gray-600">
          <span className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center mr-3 text-green-500">📞</span>
          <span>{contact.phone}</span>
        </div>
      </div>

      {/* Message Row (Conditional) */}
      {contact.message && (
        <div className="mt-4 pt-3 border-t border-gray-50 text-sm text-gray-500 italic bg-gray-50 p-2 rounded">
          "{contact.message}"
        </div>
      )}
    </div>
  );
};

export default ContactCard;