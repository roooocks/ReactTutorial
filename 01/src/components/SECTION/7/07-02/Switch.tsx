// 앱 컴포넌트에 작성
// const status = 'success';

// return (
//   <>
//     <Switch status={status} />
//   </>
// );

const Switch = ({ status }: {
  status: string
}) => {
  // loading, success, error, default의 메시지 처리

  // if문
  // if (status === 'loading') return <h1>Loading..</h1>;
  // else if (status === 'success') return <h1>Data loaded successfully!</h1>;
  // else if (status === 'error') return <h1>Error fetching data!</h1>;
  // else return <h1>unknown status</h1>;

  // switch문
  switch (status) {
    case 'loading':
      return <h1>Loading..</h1>;
    case 'success':
      return <h1>Data loaded successfully!</h1>;
    case 'error':
      return <h1>Error fetching data!</h1>;
    default:
      return <h1>unknown status</h1>;
  }
};

export default Switch;