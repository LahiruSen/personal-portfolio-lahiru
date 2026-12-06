"use client";
import { personalData } from "@/utils/data/personal-data";
import { isValidEmail } from "@/utils/check-email";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

// Messages are delivered by Web3Forms (https://web3forms.com) to the email that owns the key.
// The key is public by design. Set it as a build variable in Cloudflare:
//   NEXT_PUBLIC_WEB3FORMS_KEY=<your access key>
// Without it, the form is replaced by an "email me" button.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const inputClass =
  "bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] ring-0 outline-0 transition-all duration-300 px-3 py-2";

function ContactForm() {
  const [error, setError] = useState({ email: false, required: false });
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({ name: "", email: "", message: "" });

  const checkRequired = () => {
    if (userInput.email && userInput.message && userInput.name) {
      setError({ ...error, required: false });
    }
  };

  const handleSendMail = async (e) => {
    e.preventDefault();

    if (!userInput.email || !userInput.message || !userInput.name) {
      setError({ ...error, required: true });
      return;
    } else if (error.email) {
      return;
    } else {
      setError({ ...error, required: false });
    }

    try {
      setIsLoading(true);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Portfolio message from ${userInput.name}`,
          from_name: "lahirusenevirathne.com",
          ...userInput,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message);

      toast.success("Message sent successfully!");
      setUserInput({ name: "", email: "", message: "" });
    } catch {
      toast.error(`Sorry, the message could not be sent. Please email me at ${personalData.email}.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">Contact with me</p>
      <div className="max-w-3xl text-white rounded-lg border border-[#464c6a] p-3 lg:p-5">
        <p className="text-sm text-[#d3d8e8]">
          {"Have a question or an opportunity in mind? I'd love to hear from you."}
        </p>
        {WEB3FORMS_KEY ? (
          <form className="mt-6 flex flex-col gap-4" onSubmit={handleSendMail} noValidate>
            <div className="flex flex-col gap-2">
              <label className="text-base" htmlFor="contact-name">Your Name: </label>
              <input
                id="contact-name"
                className={inputClass}
                type="text"
                maxLength="100"
                required
                onChange={(e) => setUserInput({ ...userInput, name: e.target.value })}
                onBlur={checkRequired}
                value={userInput.name}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-base" htmlFor="contact-email">Your Email: </label>
              <input
                id="contact-email"
                className={inputClass}
                type="email"
                maxLength="100"
                required
                value={userInput.email}
                onChange={(e) => setUserInput({ ...userInput, email: e.target.value })}
                onBlur={() => {
                  checkRequired();
                  setError({ ...error, email: !isValidEmail(userInput.email) });
                }}
              />
              {error.email && <p className="text-sm text-red-400">Please provide a valid email!</p>}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-base" htmlFor="contact-message">Your Message: </label>
              <textarea
                id="contact-message"
                className={inputClass}
                maxLength="1000"
                required
                onChange={(e) => setUserInput({ ...userInput, message: e.target.value })}
                onBlur={checkRequired}
                rows="4"
                value={userInput.message}
              />
            </div>
            <div className="flex flex-col items-center gap-3">
              {error.required && <p className="text-sm text-red-400">All fields are required!</p>}
              <button
                type="submit"
                className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 md:px-12 py-2.5 md:py-3 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span>Sending Message...</span>
                ) : (
                  <span className="flex items-center gap-1">
                    Send Message
                    <TbMailForward size={20} />
                  </span>
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 flex justify-center">
            <a
              href={`mailto:${personalData.email}`}
              className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 md:px-12 py-2.5 md:py-3 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out md:font-semibold"
            >
              Email me
              <TbMailForward size={20} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactForm;
