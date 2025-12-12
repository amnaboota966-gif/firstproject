"use client";
import React, { useState } from "react";

export default function ContactUs() {
  // Using let, const & var inside React function
  let formTitle = "Contact Us";      // let example
  const buttonColor = "bg-green-900"; // const example
  var apiStatus = "Pending";          // var example (not recommended normally)

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // Input Change Function
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Promise Function for Send Message
  const sendMessagePromise = () => {
    return new Promise((resolve, reject) => {
      // Simple fake backend delay
      setTimeout(() => {
        if (form.name && form.email && form.message) {
          apiStatus = "Success";
          resolve("Message Sent Successfully!");
        } else {
          apiStatus = "Failed";
          reject("Please fill all required fields!");
        }
      }, 1500);
    });
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await sendMessagePromise();
      alert(response + " (Status: " + apiStatus + ")");
    } catch (error) {
      alert(error + " (Status: " + apiStatus + ")");
    }
  };

  return (
    <section className="text-gray-600 body-font relative">
      <div className="container px-5 py-24 mx-auto">
        
        {/* Heading */}
        <div className="flex flex-col text-center w-full mb-12">
          <h1 className="sm:text-4xl text-3xl font-medium title-font mb-4 text-gray-900">
            {formTitle}
          </h1>
          <p className="lg:w-2/3 mx-auto leading-relaxed text-base">
            Feel free to contact us for any kind of project or help.
            Our team will respond as soon as possible.
          </p>
        </div>

        <div className="lg:w-1/2 md:w-2/3 mx-auto">
          <form onSubmit={handleSubmit}>
            <div className="flex flex-wrap -m-2">

              {/* Name */}
              <div className="p-2 w-1/2">
                <div className="relative">
                  <label className="leading-7 text-sm text-gray-600">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 
                    focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 
                    text-base outline-none py-1 px-3 transition-colors duration-200 ease-in-out"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="p-2 w-1/2">
                <div className="relative">
                  <label className="leading-7 text-sm text-gray-600">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 
                    focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 
                    text-base outline-none py-1 px-3 transition-colors duration-200 ease-in-out"
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="p-2 w-full">
                <div className="relative">
                  <label className="leading-7 text-sm text-gray-600">
                    Phone
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 
                    focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 
                    text-base outline-none py-1 px-3 transition-colors duration-200 ease-in-out"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="p-2 w-full">
                <div className="relative">
                  <label className="leading-7 text-sm text-gray-600">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 
                    focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 
                    h-32 text-base outline-none py-1 px-3 transition-colors duration-200 ease-in-out"
                    required
                  ></textarea>
                </div>
              </div>

              {/* Button */}
              <div className="p-2 w-full">
                <button
                  type="submit"
                  className={`flex mx-auto text-white ${buttonColor} border-0 py-2 px-8 
                  focus:outline-none hover:bg-green-400 rounded text-lg`}
                >
                  Send Message
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
