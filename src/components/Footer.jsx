const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-lg font-semibold mb-2">DSA Mastery by Eswar</p>
          <p className="text-gray-400 text-sm">
            Learn Data Structures & Algorithms with clarity and simplicity
          </p>
          <p className="text-gray-500 text-sm mt-4">
            © {new Date().getFullYear()} DSA Mastery by Eswar. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-3 flex items-center justify-center gap-2">
            Made with <span className="text-red-500 animate-pulse">❤️</span> lots of love
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

