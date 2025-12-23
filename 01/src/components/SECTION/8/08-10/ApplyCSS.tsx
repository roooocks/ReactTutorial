// App 컴포넌트
// <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
//   <ApplyCSS />
// </div>

const ApplyCSS = () => {
  return (
    <>
      {/* CSS file */}
      <button className="button">
        Click Me
      </button>

      {/* Tailwind */}
      <button className="btns">
        Click Me
      </button>
    </>
  );
};

export default ApplyCSS;