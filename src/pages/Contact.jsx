import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [message, setMessage] = useState();

  const handleSubmit = (e) => {
    e.preventDefault();
    setName("");
    setEmail("");
    setMessage("");
    alert("Message sent successfully!");
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 py-16 px-6 flex justify-center items-center">
      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* ---------- Left Info Section ---------- */}
        <div className="bg-indigo-600 text-white p-10 flex flex-col justify-center gap-6">
          <h2 className="text-3xl font-semibold mb-4">Contact Information</h2>
          <div>
            <h4 className="font-medium text-lg">Address</h4>
            <p>
              3rd Floor, RS Tower, Circuit House Sq. Jeevan Jyoti Colony, Satna
              M.P. 485001
            </p>
          </div>
          <div>
            <h4 className="font-medium text-lg">Email</h4>
            <p>info@tfpfoundation.org</p>
          </div>
          <div>
            <h4 className="font-medium text-lg">Phone</h4>
            <p>+91 98765 43210</p>
          </div>
        </div>

        {/* ---------- Right Form Section ---------- */}
        <div className="p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            Send us a Message
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows="4"
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            ></textarea>

            <button
              type="submit"
              className="bg-indigo-600 text-white py-3 rounded-full font-medium hover:bg-indigo-700 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
