import contactImg from "../../assets/img/contact/download 2.png";

export default function ContactSection() {
  return (
    <section className="bg-[#070B3B] py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[10px]">

        {/* Left Image */}
        <div className="h-full">
          <img
            src={contactImg}
            alt="Contact"
            className="w-full h-full object-cover min-h-[650px]"
          />
        </div>

        {/* Right Form Box */}
        <div className="bg-[#2C2F54] p-8 md:p-14 flex flex-col justify-center">

          {/* Small Heading */}
          <div className="flex items-center gap-3 mb-5">
            <span className="w-7 h-[2px] bg-[#EAB308]"></span>

            <h5 className="text-[#EAB308] text-lg font-semibold">
              Contact Us
            </h5>
          </div>

          {/* Main Heading */}
          <h2 className="text-white text-4xl md:text-6xl font-bold leading-tight mb-6">
            Tell Us{" "}
            <span
              style={{
                background:
                  "linear-gradient(90deg, #F472B6 0%, #EAB308 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              About
            </span>{" "}
            Your Project
          </h2>

          {/* Description */}
          <p className="text-[#E5E7EB] text-lg leading-10 mb-10 max-w-xl">
            Fill out the form below and our team will get back to
            you within one business day.
          </p>

          {/* Form */}
          <form className="space-y-5">

            {/* Name */}
            <input
              type="text"
              placeholder="Your Name"
              className="w-full h-16 px-6 rounded-full bg-[#0B0D3D] text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-[#EAB308]"
            />

            {/* Phone */}
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full h-16 px-6 rounded-full bg-[#0B0D3D] text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-[#EAB308]"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email Address"
              className="w-full h-16 px-6 rounded-full bg-[#0B0D3D] text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-[#EAB308]"
            />

            {/* Message */}
            <textarea
              rows="5"
              placeholder="Write Your Message"
              className="w-full px-6 py-5 rounded-[30px] bg-[#0B0D3D] text-white placeholder:text-gray-400 outline-none border border-transparent focus:border-[#EAB308] resize-none"
            ></textarea>

            {/* Button */}
            <button
              type="submit"
              className="mt-3 px-10 py-4 rounded-full text-white font-semibold text-lg transition-all duration-300 hover:scale-[1.02]"
              style={{
                background:
                  "linear-gradient(90deg, #F472B6 0%, #EAB308 100%)",
              }}
            >
              Send Message
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}