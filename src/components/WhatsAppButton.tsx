const WhatsAppIcon = () => (
  <svg viewBox="0 0 32 32" fill="currentColor" className="w-7 h-7">
    <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.129 6.744 3.047 9.378L1.054 31.29l6.118-1.96a15.906 15.906 0 008.832 2.674C24.826 32 32 24.826 32 16.004 32 7.176 24.826 0 16.004 0zm9.302 22.602c-.39 1.1-1.932 2.014-3.163 2.28-.844.18-1.946.322-5.656-1.216-4.746-1.966-7.8-6.788-8.036-7.104-.228-.316-1.862-2.482-1.862-4.734 0-2.252 1.178-3.36 1.596-3.82.39-.428 1.024-.632 1.632-.632.198 0 .374.01.534.018.462.02.694.046 1 .764.382.898 1.312 3.19 1.428 3.422.116.232.232.546.076.862-.148.322-.278.462-.51.73-.232.268-.452.474-.684.764-.214.252-.454.522-.19.984.264.454 1.176 1.94 2.526 3.142 1.734 1.546 3.194 2.026 3.648 2.252.346.172.758.138 1.032-.152.348-.368.778-.978 1.214-1.58.312-.43.704-.484 1.084-.332.384.146 2.436 1.148 2.854 1.358.418.21.696.316.798.488.1.172.1.996-.29 2.096z"/>
  </svg>
);

const WhatsAppButton = () => {
  const phoneNumber = "919650660136";
  const message = encodeURIComponent("Hi! I'm interested in Teal Tourism experiences. Can you help me plan a journey?");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
};

export default WhatsAppButton;
