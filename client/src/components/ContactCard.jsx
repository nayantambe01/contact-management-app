const ContactCard = ({ contact, onDelete }) => {
  return (
    <div className="relative p-5 overflow-hidden transition-all duration-200 bg-white border border-gray-100 group rounded-xl hover:shadow-md hover:border-blue-200">
      <div className="absolute top-0 left-0 w-1 h-full transition-opacity bg-blue-500 opacity-0 group-hover:opacity-100"></div>
      
      <div className="flex items-start justify-between">
        <h3 className="mb-1 text-lg font-bold text-gray-800">{contact.name}</h3>
        <button 
          onClick={() => onDelete(contact._id)}
          className="p-1 text-gray-400 transition-colors hover:text-red-500"
          title="Delete Contact"
        >
          🗑️
        </button>
      </div>
      
      <div className="mt-2 space-y-2">
        <div className="flex items-center text-sm text-gray-600">
          <span className="flex items-center justify-center w-8 h-8 mr-3 text-blue-500 rounded-full bg-blue-50">📧</span>
          <span className="truncate" title={contact.email}>{contact.email}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-600">
          <span className="flex items-center justify-center w-8 h-8 mr-3 text-green-500 rounded-full bg-green-50">📞</span>
          <span>{contact.phone}</span>
        </div>
      </div>

      {contact.message && (
        <div className="p-2 pt-3 mt-4 text-sm italic text-gray-500 border-t rounded border-gray-50 bg-gray-50">
          "{contact.message}"
        </div>
      )}
    </div>
  );
};

export default ContactCard;