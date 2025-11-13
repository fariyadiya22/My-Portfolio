import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="py-10 px-4 bg-gray-700 text-black text-center">
      <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
      
      <p className="mb-4">
 📞 <a href="mailto:fariyadiya05@gmail.com" className="link text-black">01793507542</a>
      </p>
      <p className="mb-4">
       📧 <a href="mailto:fariyadiya05@gmail.com" className="link text-black">fariyadiya05@gmail.com</a>
      </p>
      <div className="flex justify-center gap-4">
        <a href="https://github.com/fariyadiya22" className="btn bg-blue-800  btn-sm">GitHub</a>
        <a href="https://www.linkedin.com/in/fariya-diya-7b6070385/?trk=opento_sprofile_details" className="btn bg-blue-800  btn-sm">LinkedIn</a>
      </div>
    <h6 className="mt-2">DHAKA, BANGLADESH</h6>
    </footer>
  );
};

export default Footer;
