const Calculator = () => {
  return (
    <>
      {/* react에서는 body를 직접적으로 건드리기가 어려워서 그것을 대체할 내용을 따로 준비한다고 한다. */}
      {/* 그냥 * 주면 되는거 아닌가...? 왜 그런지 모르겠네;; // 알고보니 *쓰면 너무 최상위라 변경이 안된다 ㅋㅋㅋ */}
      <div className="bg-[#1f1f1f] flex items-center justify-center h-screen">
        <article className="w-[282px] border border-solid border-[#333] bg-[#ccc] p-1">
          <form className="grid grid-cols-[repeat(4, 65px)] auto-rows-[65px] gap-1" name="forms">
            <input type="text" className="calc-btn calc-input" name="output" readOnly />
            <input type="button" className="calc-btn calc-clear" value="C" />
            <input type="button" className="calc-btn calc-operator" value="/" />
            <input type="button" className="calc-btn calc-number" value="1" />
            <input type="button" className="calc-btn calc-number" value="2" />
            <input type="button" className="calc-btn calc-number" value="3" />
            <input type="button" className="calc-btn calc-operator" value="*" />
            <input type="button" className="calc-btn calc-number" value="4" />
            <input type="button" className="calc-btn calc-number" value="5" />
            <input type="button" className="calc-btn calc-number" value="6" />
            <input type="button" className="calc-btn calc-operator" value="+" />
            <input type="button" className="calc-btn calc-number" value="7" />
            <input type="button" className="calc-btn calc-number" value="8" />
            <input type="button" className="calc-btn calc-number" value="9" />
            <input type="button" className="calc-btn calc-operator" value="-" />
            <input type="button" className="calc-btn calc-dot" value="." />
            <input type="button" className="calc-btn calc-number" value="0" />
            <input type="button" className="calc-btn calc-operator col-span-2" value="=" />
          </form>
        </article>
      </div>
    </>
  );
};

export default Calculator;