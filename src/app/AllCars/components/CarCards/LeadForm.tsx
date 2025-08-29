import { useState } from "react";
import { createLead } from "@/lib/api"; // import your API function for creating leads

const LeadForm = ({ listingId, dealerId, onClose }: { listingId: string, dealerId: string, onClose: () => void }) => {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createLead({ email, phone, name, listingId, dealerId });
      alert("Lead submitted successfully!");
      onClose(); // Close the popup after successful submission
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h3 className="text-lg text-[#7800B0] font-bold mb-4">Request Info</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-black"
          />  
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-2 border border-gray-300 rounded-md text-black"
          />
          <input
            type="text"
            placeholder="Phone (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md text-black"
          />
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-300 text-gray-700 border-gray-300 py-2 px-4 rounded-md border-2 hover:border-black hover:bg-white transition-all duration-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#7800B0] border-2 borer-[#7800B0] text-white py-2 px-4 hover:bg-white hover:text-[#7800B0] rounded-md transition-all duration-300"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;
