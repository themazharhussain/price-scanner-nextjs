const PLAY_STORE_URL = "https://play.google.com/store/apps?hl=en";

const Button = ({ buttonText = "Download App", className = "" }) => {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative inline-flex items-center justify-center px-5 py-2.5 overflow-hidden font-medium bg-purple-SECONDARY text-purple-PRIMARY transition duration-500 ease-out rounded-lg shadow-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-PRIMARY ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-500 -translate-x-full bg-purple-PRIMARY group-hover:translate-x-0 ease"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </span>
      <span
        aria-hidden="true"
        className="absolute flex items-center justify-center w-full h-full text-purple-PRIMARY transition-all duration-500 transform group-hover:translate-x-full ease"
      >
        {buttonText}
      </span>
      {/* Sizes the button; the visible label is the span above */}
      <span className="relative invisible">{buttonText}</span>
      <span className="sr-only">{buttonText}</span>
    </a>
  );
};

export default Button;
