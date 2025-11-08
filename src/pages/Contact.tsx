import React, { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Contact Form Submitted:", formData)
    alert("Message sent successfully ✅")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center px-6 py-16">
      {/* 🏷️ Header Section */}
      <div className="max-w-3xl text-center mb-12">
        <h1 className="text-4xl font-bold text-indigo-700 dark:text-indigo-300 mb-3">
          Get in Touch with Us
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Have questions, suggestions, or feedback?  
          We’d love to hear from you! Fill out the form below or reach us directly.
        </p>
      </div>

      {/* 💬 Contact Section */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
        >
          <h2 className="text-2xl font-semibold text-indigo-700 dark:text-indigo-300 mb-6">
            Send a Message
          </h2>

          {/* Name */}
          <div className="mb-4">
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
            />
          </div>

          {/* Subject */}
          <div className="mb-4">
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="HR Inquiry, Support, Feedback..."
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
            />
          </div>

          {/* Message */}
          <div className="mb-6">
            <label className="block text-gray-700 dark:text-gray-300 font-medium mb-1">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              required
              rows={5}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition duration-300 flex justify-center items-center gap-2 shadow-md hover:shadow-lg"
          >
            <Send className="w-4 h-4" /> Send Message
          </button>
        </form>

        {/* Contact Information */}
        <div className="bg-indigo-600 dark:bg-indigo-700 text-white rounded-2xl shadow-lg p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
          <p className="text-indigo-100 mb-8">
            Our HR team is always ready to assist you.  
            Reach us via the following methods:
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5" />
              <p>support@hragent.com</p>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" />
              <p>+1 (234) 567-890</p>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5" />
              <p>123 HR Avenue, Talent City, USA</p>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-sm text-indigo-200">
              Office Hours: Mon – Fri, 9:00 AM – 6:00 PM
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
