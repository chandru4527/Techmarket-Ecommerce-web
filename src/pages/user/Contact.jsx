import React from "react";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";

// icons
import { MdEmail, MdPhone, MdLocationOn, MdAccessTime, MdArrowForward, } from "react-icons/md";

// components
import Button from "../../components/Button";
import Input from "../../components/forms/Input";
import Textarea from "../../components/forms/Textarea";

// utils
import toastify from "../../utils/toastify";

const Contact = () => {

  const contactDetails = [
    {
      icon: MdPhone,
      title: "Phone",
      value: "+91 98765 43210",
      desc: "Mon - Sat, 9:00 AM - 6:00 PM",
    },
    {
      icon: MdEmail,
      title: "Email",
      value: "support@techmarket.com",
      desc: "We're always happy to help.",
    },
    {
      icon: MdLocationOn,
      title: "Our Location",
      value: "Tamil Nadu, India",
      desc: "Get in touch with our team.",
    },
    {
      icon: MdAccessTime,
      title: "Working Hours",
      value: "Monday - Saturday",
      desc: "9:00 AM - 6:00 PM",
    },
  ];

  const { register, handleSubmit, reset, formState: { errors, isSubmitting }, } = useForm({
    mode: "onBlur",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      // console.log("Contact Form Data:", data);

      // Connect your contact API here.

      toastify.success("Message send successfully!");
      reset();
    } catch (error) {
      toastify.error(
        error?.response?.data?.message || "Failed to submit your message."
      );
    }
  };

  return (
    <div className="space-y-5">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-14 text-center"
      >
        <h1 className="mt-5 text-3xl font-bold text-[#061336] md:text-5xl">
          Get in Touch
          <span className="block text-[#015BFA]">
            We'd Love to Hear From You
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
          Have questions about our products or need assistance with
          your orders? Our team is always ready to help you.
        </p>
      </motion.div>

      <div className="grid items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left Section - Map & Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col"
        >
          <h2 className="mb-5 text-2xl font-bold text-[#061336]">
            Find Us Here
          </h2>

          {/* Google Map */}
          <div className="overflow-hidden rounded-md bg-gray-100">
            <iframe
              title="TechMarket Location"
              src="https://maps.google.com/maps?q=Tamil%20Nadu%2C%20India&t=&z=7&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="370"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact Information */}
          <div className="mt-8 flex-1">
            <h2 className="mt-4 text-2xl font-bold text-[#061336]">
              Get in Touch With Us
            </h2>

            <div className="mt-8 grid gap-x-6 gap-y-7 sm:grid-cols-2">
              {contactDetails.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                  className="flex items-start gap-3"
                >
                  <div className="shrink-0 pt-1 text-[#015BFA]">
                    <item.icon size={24} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#061336]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-[#015BFA]">
                      {item.value}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Section - Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col"
        >
          <div className="mb-5">
            <h2 className="text-2xl font-bold text-[#061336]">
              Leave Us a Message
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Fill out the form below and we'll get back to you
              as soon as possible.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <Input
              label="Name"
              type="text"
              placeholder="Enter your full name"
              error={errors.name?.message}
              {...register("name", {
                required: "Name is required.",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters.",
                },
                maxLength: {
                  value: 50,
                  message: "Name cannot exceed 50 characters.",
                },
                pattern: {
                  value: /^[a-zA-Z\s]+$/,
                  message: "Name can only contain letters and spaces.",
                },
              })}
            />

            {/* Email & Phone */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                error={errors.email?.message}
                {...register("email", {
                  required: "Email is required.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address.",
                  },
                })}
              />

              <Input
                label="Phone"
                type="tel"
                placeholder="Enter phone number"
                error={errors.phone?.message}
                {...register("phone", {
                  required: "Phone number is required.",
                  pattern: {
                    value: /^[6-9]\d{9}$/,
                    message: "Enter a valid 10-digit mobile number.",
                  },
                })}
              />
            </div>

            {/* Subject */}
            <Input
              label="Subject"
              type="text"
              placeholder="Enter message subject"
              error={errors.subject?.message}
              {...register("subject", {
                required: "Subject is required.",
                minLength: {
                  value: 5,
                  message: "Subject must be at least 5 characters.",
                },
                maxLength: {
                  value: 100,
                  message: "Subject cannot exceed 100 characters.",
                },
              })}
            />

            {/* Message */}
            <Textarea
              label="Message"
              placeholder="Type your message here..."
              rows={5}
              showCount
              maxLength={400}
              error={errors.message?.message}
              {...register("message", {
                required: "Message is required.",
                minLength: {
                  value: 10,
                  message: "Message must be at least 10 characters.",
                },
                maxLength: {
                  value: 1000,
                  message: "Message cannot exceed 1000 characters.",
                },
              })}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              icon={MdArrowForward}
              iconPosition="end"
              text={isSubmitting ? "Sending..." : "Send Message"}
              disabled={isSubmitting}
              className="flex items-center gap-3 py-3"
            />
          </form>
        </motion.div>
      </div>
      
    </div>
  );
};

export default Contact;