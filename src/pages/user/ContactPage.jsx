import { useState } from "react";
import Layout from "../../components/Layouts/UserLayout";
import { handleAddContact } from "../../services/Contacts/contactHandlers";
import Button from "../../components/UI/Button";
import LoadingSpinner from "../../components/UI/LoadingSpinner";
import {
  FaEnvelope,
  FaUser,
  FaCommentDots,
  FaPaperPlane,
  FaInstagram,
  FaTwitter,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";
import ContactIllustration from "../../assets/img/contact_logo.png";

const ContactPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [newContact, setNewContact] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await handleAddContact(newContact);
      setNewContact({ name: "", email: "", subject: "", message: "" });
      alert("Pesan berhasil dikirim!");
    } catch (error) {
      alert("Terjadi kesalahan saat mengirim pesan!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <section className="pt-24 pb-12 font-Poppins bg-slate-50 px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
            Hubungi Kami
          </h2>
          <p className="text-sm md:text-base text-slate-600 mt-2 max-w-md mx-auto">
            Silakan isi formulir berikut untuk menghubungi kami. Kami akan
            merespon secepat mungkin!
          </p>
        </div>

        {/* Card */}
        <div className="max-w-6xl mx-auto bg-white shadow-lg border border-slate-200 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Illustration (hidden on mobile) */}
          <div className="hidden sm:flex bg-white justify-center items-center p-6 md:col-span-4">
            <img
              src={ContactIllustration}
              alt="Contact Us"
              className="w-40 md:w-48 opacity-90 "
            />
          </div>

          {/* Form */}
          <div className="p-6 sm:p-8 md:col-span-6 border-t sm:border-t-0 md:border-l md:border-r border-slate-200">
            {isLoading && (
              <div className="flex justify-center mb-6">
                <LoadingSpinner />
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <InputField
                icon={<FaUser />}
                placeholder="Nama Lengkap"
                value={newContact.name}
                onChange={(e) =>
                  setNewContact({ ...newContact, name: e.target.value })
                }
              />

              {/* Email */}
              <InputField
                icon={<FaEnvelope />}
                placeholder="Email"
                type="email"
                value={newContact.email}
                onChange={(e) =>
                  setNewContact({ ...newContact, email: e.target.value })
                }
              />

              {/* Subject */}
              <InputField
                icon={<FaCommentDots />}
                placeholder="Subjek"
                value={newContact.subject}
                onChange={(e) =>
                  setNewContact({ ...newContact, subject: e.target.value })
                }
              />

              {/* Message */}
              <textarea
                rows="4"
                placeholder="Pesan Anda"
                className="w-full text-sm px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-700 resize-none"
                value={newContact.message}
                onChange={(e) =>
                  setNewContact({ ...newContact, message: e.target.value })
                }
                required
              />

              {/* Button */}
              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium px-6 py-3 rounded-lg shadow-md transition"
                >
                  <FaPaperPlane />
                  {isLoading ? "Mengirim..." : "Kirim Pesan"}
                </Button>
              </div>
            </form>
          </div>

          {/* Social Media */}
          <div className="p-6 md:col-span-2 bg-slate-50 flex flex-col justify-center">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 text-center">
              Ikuti Kami
            </h3>

            <div className="flex justify-center gap-4 text-slate-600">
              <SocialLink
                href="https://instagram.com/kopegtelmlg"
                icon={<FaInstagram />}
                color="hover:text-pink-500"
              />
              <SocialLink
                href="https://x.com/kopegtelmlg"
                icon={<FaTwitter />}
                color="hover:text-black"
              />
              <SocialLink
                href="https://facebook.com/kopegtelmlg"
                icon={<FaFacebook />}
                color="hover:text-blue-600"
              />
              <SocialLink
                href="https://linkedin.com/company/kopegtelmlg"
                icon={<FaLinkedin />}
                color="hover:text-sky-700"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

/* ---------- Reusable Components ---------- */

const InputField = ({ icon, ...props }) => (
  <div className="relative">
    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
      {icon}
    </span>
    <input
      {...props}
      required
      className="w-full text-sm pl-11 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-700"
    />
  </div>
);

const SocialLink = ({ href, icon, color }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`text-2xl text-slate-600 transition transform hover:-translate-y-1 ${color}`}
  >
    {icon}
  </a>
);

export default ContactPage;
