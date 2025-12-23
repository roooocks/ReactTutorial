const InlineStyle = () => {
  // 삼항 연산자로도 사용 가능하다.
  // 다만 && 연산자는 불가능하다. color에 boolean 값 못들어가잖아..
  const isLoggedIn = false;

  // 만약 props로 넘긴다면..
  //  - { h1Style }: { h1Styl: { color: string; fontSize: string; } }
  const h1Style = {
    color: isLoggedIn ? '#ff0000' : '#00ff00',
    fontSize: '15px'
  };

  return (
    <>
      <h1 style={h1Style}>
        Inline Style
      </h1>
    </>
  );
};

export default InlineStyle;