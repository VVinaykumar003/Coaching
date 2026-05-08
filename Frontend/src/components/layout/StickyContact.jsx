import React from 'react';

const StickyContact = () => {
  return (
    <div className="fixed bottom-[168px] right-0 flex flex-col gap-2 z-40">
      
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918770459007?text=Hi%20Kunal%20Sir%2C%20I%20want%20to%20know%20more%20about%20the%20Physics%20Batch."
        target="_blank"
        rel="noopener noreferrer"
        className="bg-base-100 w-12 h-12 flex items-center justify-center rounded-l-lg shadow-[-2px_2px_10px_rgba(0,0,0,0.2)] transition-all duration-300 hover:w-14 hover:pr-2 relative group border-r-4 border-[#25D366]"
        aria-label="Chat on WhatsApp"
      >
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-7 h-7 object-contain" 
         loading='lazy'
        />
        <span className="absolute right-16 bg-neutral text-neutral-content px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-md">
          Chat on WhatsApp
        </span>
      </a>

      {/* Call Button */}
      <a
        href="tel:+918770459007"
        className="bg-base-100 w-12 h-12 flex items-center justify-center rounded-l-lg shadow-[-2px_2px_10px_rgba(0,0,0,0.2)] transition-all duration-300 hover:w-14 hover:pr-2 relative group border-r-4 border-[#007bff]"
        aria-label="Call Us Now"
      >
        <img src="https://cdn-icons-png.flaticon.com/512/724/724664.png" alt="Call Us" className="w-6 h-6 object-contain" 
         loading='lazy'
        />
        <span className="absolute right-16 bg-neutral text-neutral-content px-3 py-1.5 rounded text-xs font-medium whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 shadow-md">
          Call Us Now
        </span>
      </a>
    </div>
  );
};

export default StickyContact;