/// reducer 폴더는 원래 src 바로 아래에 있어야 한다.
/// 지금은 공부 때문에 폴더 안에 넣어 놓는다.
export const counterReducer = (count: number, action: { type: string }) => {
  switch (action.type) {
    case 'INCREMENT':
      return count + 1;
    case 'DECREMENT':
      return count - 1;
    case 'RESET':
      return 0;
    default:
      return count;
  }
};
