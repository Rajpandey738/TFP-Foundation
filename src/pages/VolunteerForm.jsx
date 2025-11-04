import React, { useState } from "react";

const VolunteerForm = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }

    if (!interest || interest === "none") {
      newErrors.interest = "Please select an area of interest";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (validateForm()) {
      const formData = { name, email, phone, interest };

      localStorage.setItem("volunteerData", JSON.stringify(formData));

      setName("");
      setEmail("");
      setPhone("");
      setInterest("");
      setErrors({});

      alert("Form submitted successfully!");
    } else {
      console.log("Form has errors");
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen volunteer-banner px-2">
      <div className="absolute inset-0 bg-[#000000d2]"></div>
      <div className="z-10 w-full max-w-md border border-blue-700  rounded-2xl p-6 md:p-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-blue-700 mb-6">
          Volunteer <span className="text-white">Form</span>
        </h2>

        <form onSubmit={onSubmitHandler}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="text-white w-full px-4 py-2 border border-white rounded-lg placeholder:text-gray-400 focus:ring-2 focus:ring-blue-700 focus:outline-none"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="text-white w-full px-4 py-2 border border-white rounded-lg placeholder:text-gray-400 focus:ring-2 focus:ring-blue-700 focus:outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-1">
              Phone Number
            </label>
            <input
              type="text"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full text-white px-4 py-2 border border-white rounded-lg placeholder:text-gray-400 focus:ring-2 focus:ring-blue-700 focus:outline-none"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          <div className="mb-2">
            <label className="block text-sm font-medium text-white mb-1">
              Area of Interest
            </label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="text-white w-full px-4 py-2 border border-white rounded-lg focus:ring-2 focus:ring-blue-700 focus:outline-none"
            >
              <option value="none">None</option>
              <option value="trainer">Trainer</option>
              <option value="contentwriter">Content Writer</option>
              <option value="digitalmarketing">Digital Marketing</option>
              <option value="webdeveloper">Web Developer</option>
              <option value="videoeditor">Video Editor</option>
            </select>
            {errors.interest && (
              <p className="text-red-500 text-sm mt-1">{errors.interest}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-blue-700 text-white py-2 px-4 rounded-full hover:bg-blue-800 transition duration-300 cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default VolunteerForm;
