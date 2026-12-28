
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  CheckCircle,
} from 'lucide-react'

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  const contactDetails = [
    {
      icon: Mail,
      title: 'Email Us',
      detail: 'hello@helaayaa.com',
      description: 'Send us your travel questions.',
    },
    {
      icon: Phone,
      title: 'Call Us',
      detail: '+94 77 123 4567',
      description: 'We are happy to help.',
    },
    {
      icon: MapPin,
      title: 'Find Us',
      detail: 'Sri Lanka',
      description: 'Discover our beautiful island.',
    },
    {
      icon: Clock,
      title: 'Availability',
      detail: 'Always Online',
      description: 'Explore Helayaa anytime.',
    },
  ]

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F3F0E8] py-24 md:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-[#AD713A] text-xs font-extrabold tracking-[3px] uppercase">
            We'd Love to Hear From You
          </span>

          <h2 className="mt-4 text-4xl md:text-6xl font-heading font-bold text-[#173F35]">
            Let's Start a
            <span className="block text-[#C58B52] italic">
              Conversation
            </span>
          </h2>

          <p className="mt-6 text-[#64736B] text-sm md:text-base leading-8">
            Have questions about exploring Sri Lanka? Need help planning
            your next adventure? We're here to help you discover more.
          </p>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 bg-[#173F35] rounded-[30px] p-8 md:p-10 text-white relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full border border-white/10" />

            <div className="relative z-10">
              <span className="text-[#E9C58B] text-xs font-bold tracking-[2px] uppercase">
                Get in Touch
              </span>

              <h3 className="mt-4 text-3xl md:text-4xl font-heading font-bold leading-tight">
                We're Here to
                <span className="block text-[#E9C58B] italic">
                  Help You.
                </span>
              </h3>

              <p className="mt-5 text-white/65 text-sm leading-7">
                Your journey around Sri Lanka starts with a simple
                conversation. Reach out to us anytime.
              </p>

              <div className="mt-10 space-y-7">
                {contactDetails.map((item, index) => {
                  const Icon = item.icon

                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-12 h-12 shrink-0 rounded-2xl bg-white/10 flex items-center justify-center text-[#E9C58B]">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h4 className="font-bold text-sm">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-[#E9C58B] text-sm font-semibold">
                          {item.detail}
                        </p>
                        <p className="mt-1 text-white/50 text-xs">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-12 pt-7 border-t border-white/15">
                <p className="text-[#E9C58B] font-heading text-xl italic">
                  ආයුබෝවන්!
                </p>
                <p className="mt-2 text-white/60 text-xs">
                  We look forward to hearing from you.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 bg-white rounded-[30px] p-7 md:p-12 shadow-sm border border-[#173F35]/5"
          >
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-[#173F35]">
              Send Us a Message
            </h3>

            <p className="mt-3 text-sm text-[#7A877F] leading-7">
              Fill in the details below and let us know how we can help.
            </p>

            {submitted ? (
              <div className="mt-12 py-12 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#E8F2E8] flex items-center justify-center text-[#3D8B54]">
                  <CheckCircle size={32} />
                </div>

                <h4 className="mt-6 text-2xl font-heading font-bold text-[#173F35]">
                  Thank You!
                </h4>

                <p className="mt-3 text-sm text-[#7A877F]">
                  Your message has been submitted successfully.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 px-7 py-3 rounded-full bg-[#173F35] text-white text-sm font-bold hover:bg-[#245C4D] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-9 space-y-6">

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-[#354B43] mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                      className="w-full px-5 py-4 rounded-xl bg-[#F8F7F3] border border-[#173F35]/10 text-sm outline-none focus:border-[#C58B52] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#354B43] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="w-full px-5 py-4 rounded-xl bg-[#F8F7F3] border border-[#173F35]/10 text-sm outline-none focus:border-[#C58B52] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#354B43] mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                    required
                    className="w-full px-5 py-4 rounded-xl bg-[#F8F7F3] border border-[#173F35]/10 text-sm outline-none focus:border-[#C58B52] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#354B43] mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    rows="5"
                    required
                    className="w-full px-5 py-4 rounded-xl bg-[#F8F7F3] border border-[#173F35]/10 text-sm outline-none focus:border-[#C58B52] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-[#C58B52] text-white font-bold text-sm hover:bg-[#AD713A] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                >
                  Send Message
                  <Send size={17} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
