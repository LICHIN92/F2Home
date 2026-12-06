
import React, { useState } from "react";
import "./Contact.css";
import { FaWhatsappSquare } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";
import { TfiEmail } from "react-icons/tfi";
import { IoLocationOutline } from "react-icons/io5";
import { GoClock } from "react-icons/go";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Data:", formData);

    alert("Your message has been submitted successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="f2-contact">
      <div className="contact-banner">
        <h1>Get In Touch</h1>
        <p>
          We're always happy to hear from you.
          Let us know how we can help!
        </p>
      </div>

      <div className="contact-container">
        <div className="Contact_Container">

          <div className="Info_div">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>
                Have questions about your orders?
                Our team is here to help you.
              </p>
              <br />

              <div className="info-item ">
                {/* <i className="bi bi-telephone">
                  <FiPhone />

                </i>
                <FiPhone /> */}

                <div>
                  <h5>
                    <FiPhone />
                    Phone
                  </h5>
                  <p>+91 8086200861</p>
                </div>
              </div>

              <div className="info-item">

                <div>
                  <h5>
                    <TfiEmail />

                    Email</h5>
                  <p>support@f2home.in</p>
                </div>
              </div>

              <div className="info-item">
                <div>
                  <h5>
                    <IoLocationOutline />

                    Address</h5>
                  <p>Your business address, Kerala</p>
                </div>
              </div>

              <div className="info-item">
                <div className="workingHour">
                  <h5> <GoClock/> Working Hours</h5>
                  <p>Monday - Sunday</p>
                  <p className="pp">9:00 AM - 8:00 PM</p>
                </div>
              </div>

              <div className="chatDiv">
                <a
                  href="https://wa.me/918086200861"
                  target="_blank"
                  rel="noreferrer"
                  className="whatsapp-btn"
                >
                  <i className="bi bi-whatsapp">
                    <FaWhatsappSquare fill="white" size={30} />
                  </i>
                  Chat With Us
                </a>
              </div>
            </div>
          </div>

          <div className="contact_form_div">
            <div className="contact-form">
              <h3>Send Us a Message</h3>
              <p>Fill out the form and we'll get back to you.</p>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="inputLabel">
                    <label>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="inputLabel">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="inputLabel">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      required
                    />
                  </div>

                  <div className="inputLabel">
                    <label>Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Enter subject"
                      required
                    />
                  </div>

                  <div className="inputLabel">
                    <label>Your Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      rows="5"

                      required
                    />
                  </div>
                </div>

                <button type="submit">
                  Send Message
                  <i className="bi bi-arrow-right"></i>
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
