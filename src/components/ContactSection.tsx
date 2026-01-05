import { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-gradient-to-br from-purple-900 to-blue-900">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4 lg:mb-8 text-center animate-on-scroll">
            Let's Work Together
          </h2>
          <p className="text-base lg:text-xl text-purple-200 mb-8 lg:mb-12 text-center animate-on-scroll">
            Have a project in mind? We'd love to hear from you.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-6 animate-on-scroll">
            <div>
              <label htmlFor="name" className="block text-white text-sm lg:text-base mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 lg:px-4 py-2 lg:py-3 rounded-lg text-sm lg:text-base focus:ring-2 focus:ring-purple-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-white text-sm lg:text-base mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 lg:px-4 py-2 lg:py-3 rounded-lg text-sm lg:text-base focus:ring-2 focus:ring-purple-400 focus:outline-none"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-white text-sm lg:text-base mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3 lg:px-4 py-2 lg:py-3 rounded-lg text-sm lg:text-base focus:ring-2 focus:ring-purple-400 focus:outline-none resize-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-white text-purple-900 px-6 lg:px-8 py-2.5 lg:py-3 rounded-full font-semibold text-sm lg:text-base hover:bg-purple-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
