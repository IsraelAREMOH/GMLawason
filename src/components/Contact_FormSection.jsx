import { useState } from "react";
import { serviceIcons } from "../constants";
import { MapPin, Phone, Mail } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/contact";

const FIELD_CLASS =
  "w-full p-3 border border-ink/15 bg-paper text-ink placeholder-ink/30 text-sm focus:outline-none focus:border-forest transition-colors";
const LABEL_CLASS = "block mb-2 text-xs font-semibold uppercase tracking-widest2 text-ink/50";

const Contact_FormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    services: [],
    message: "",
  });

  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      const newServices = checked
        ? [...formData.services, value]
        : formData.services.filter((s) => s !== value);

      setFormData({ ...formData, services: newServices });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSuccess("");
    setIsSubmitting(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || [{ msg: data.message || "An error occurred" }]);
      } else {
        setSuccess("Message sent successfully! We'll be in touch shortly.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          business: "",
          services: [],
          message: "",
        });
      }
    } catch {
      setErrors([{ msg: "Something went wrong. Try again later." }]);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-ink py-24 md:py-32">
      <Container>
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Get In Touch"
          heading="Let's talk about your project"
          body="We're always ready for the next big story. Fill out the form and we'll guide you through the next steps."
          className="mx-auto"
        />

        <div className="mt-14 grid sm:grid-cols-3 gap-2 max-w-4xl mx-auto">
          <div className="flex flex-col items-center gap-3 border border-paper/10 p-8 text-center">
            <MapPin className="text-ember" size={22} strokeWidth={1.5} />
            <h3 className="text-sm font-semibold text-paper">Visit Our Studio</h3>
            <p className="text-paper/50 text-sm">
              Xpress House, Off Otumba Jobi Fele Way, Alausa Ikeja, Lagos State
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 border border-paper/10 p-8 text-center">
            <Phone className="text-ember" size={22} strokeWidth={1.5} />
            <h3 className="text-sm font-semibold text-paper">Call Us</h3>
            <a href="tel:+2348055603608" className="text-paper/50 text-sm hover:text-paper">
              +234 805 5603 608
            </a>
          </div>
          <div className="flex flex-col items-center gap-3 border border-paper/10 p-8 text-center">
            <Mail className="text-ember" size={22} strokeWidth={1.5} />
            <h3 className="text-sm font-semibold text-paper">Email Us</h3>
            <a
              href="mailto:GMLawasonstudios@gmail.com"
              className="text-paper/50 text-sm hover:text-paper break-all"
            >
              GMLawasonstudios@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-14 max-w-4xl mx-auto bg-paper p-8 sm:p-12">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className={LABEL_CLASS}>
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={FIELD_CLASS}
              />
            </div>
            <div>
              <label htmlFor="phone" className={LABEL_CLASS}>
                Phone Number *
              </label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className={FIELD_CLASS}
              />
            </div>
            <div>
              <label htmlFor="email" className={LABEL_CLASS}>
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={FIELD_CLASS}
              />
            </div>
            <div>
              <label htmlFor="business" className={LABEL_CLASS}>
                Business Name
              </label>
              <input
                type="text"
                id="business"
                name="business"
                value={formData.business}
                onChange={handleChange}
                className={FIELD_CLASS}
              />
            </div>

            <div className="md:col-span-2">
              <span className={LABEL_CLASS}>Services You're Interested In</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm mt-1">
                {Object.keys(serviceIcons).map((service) => (
                  <label
                    key={service}
                    className="flex items-center gap-2 text-ink/70 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      id={`services-${service}`}
                      name="services"
                      value={service}
                      checked={formData.services.includes(service)}
                      onChange={handleChange}
                      className="accent-forest"
                    />
                    {service}
                  </label>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <label htmlFor="message" className={LABEL_CLASS}>
                Your Message *
              </label>
              <textarea
                id="message"
                placeholder="Tell us about your project"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={FIELD_CLASS}
                rows={5}
                required
              ></textarea>
            </div>

            <div className="md:col-span-2">
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Submit"}
              </Button>
            </div>

            {errors.length > 0 && (
              <div className="md:col-span-2 bg-red-50 text-red-700 text-sm p-4">
                <ul className="list-disc list-inside">
                  {errors.map((err, idx) => (
                    <li key={idx}>{err.msg}</li>
                  ))}
                </ul>
              </div>
            )}

            {success && (
              <div className="md:col-span-2 bg-forest-50 text-forest-600 text-sm p-4">
                {success}
              </div>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
};

export default Contact_FormSection;
