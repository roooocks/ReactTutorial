const Calculator = () => {
  return (
    <>
      <article className="w-[282px] border border-solid border-[#333] bg-[#ccc] p-1">
        <form name="forms" className="grid grid-cols-4 auto-rows-[65px] gap-1">
          <input type="text" className="calBtn" name="output" readOnly />
          <input type="button" className="calBtn clear" value="C" />
          <input type="button" className="calBtn operator" value="/" />
          <input type="button" className="calBtn" value="1" />
          <input type="button" className="calBtn" value="2" />
          <input type="button" className="calBtn" value="3" />
          <input type="button" className="calBtn operator" value="*" />
          <input type="button" className="calBtn" value="4" />
          <input type="button" className="calBtn" value="5" />
          <input type="button" className="calBtn" value="6" />
          <input type="button" className="calBtn operator" value="+" />
          <input type="button" className="calBtn" value="7" />
          <input type="button" className="calBtn" value="8" />
          <input type="button" className="calBtn" value="9" />
          <input type="button" className="calBtn operator" value="-" />
          <input type="button" className="calBtn dot" value="." />
          <input type="button" className="calBtn" value="0" />
          <input type="button" className="calBtn operator result" value="=" />
        </form>
      </article>
    </>
  );
};

export default Calculator;