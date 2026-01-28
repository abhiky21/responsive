import React from "react";

function ContactUs() {
  const bb = ' border-b border-b-black px-3 py-2 outline-none outline-0'
  return (
    <div className={`max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg`}>
      <h2 className={`text-2xl font-semibold text-center mb-2`}>
        DROP US A MESSAGE
      </h2>
      <p className={`text-gray-600 text-center mb-6 text-sm`}>
        Fill this and we will be in touch with you soon.
      </p>

      <form className={`space-y-2`}>
        <div>
          <label className={`block text-sm font-medium text-gray-700`}>
            Your Name*
          </label>
          <input
            type="text"
            placeholder="Your Name"
            className={`w-full mt-1 ${bb}`}
          />
        </div>

        <div>
          <label className={`block text-sm font-medium text-gray-700`}>
            Email Address*
          </label>
          <input
            type="email"
            placeholder="Email Address"
            className={`w-full mt-1 ${bb}`}
          />
        </div>

        <div>
          <label className={`block text-sm font-medium text-gray-700`}>
            Phone Number*
          </label>
          <input
            type="number"
            placeholder="Enter your phone number"
            className={`w-full mt-1 ${bb}`}
          />
        </div>

        <div>
          <label className={`block text-sm font-medium text-gray-700`}>
            City*
          </label>
          <input
            type="text"
            placeholder="Pune"
            className={`w-full mt-1 ${bb}`}
          />
        </div>

        <div>
          <label className={`block text-sm font-medium text-gray-700`}>
            Message*
          </label>
          <textarea
            placeholder="Enter Your Message Here"
            className={`w-full mt-1 ${bb}`}
          ></textarea>
        </div>

        <button
          type="submit"
          className={`w-full bg-blue-600 text-white py-2 px-4 rounded-lg`}
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default ContactUs;
