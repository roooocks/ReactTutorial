const GlobalCSS = () => {
  return (
    <>
      {/* CSS file */}
      <button className="button">
        Click Me
      </button>

      {/* Tailwind */}
      <button className="bg-green-500 text-white py-3 px-5 border-none cursor-pointer rounded transition-colors duration-300 hover:bg-green-600">
        Click Me
      </button>
    </>
  );
};

export default GlobalCSS;