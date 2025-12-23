import { useState } from "react";

const Notification = () => {
  const [showNotification, setShowNotification] = useState(false);

  return (
    <>
      {showNotification &&
        <>
          <h1>📢 새로운 알림이 도착했습니다!</h1>
          <button onClick={() => setShowNotification(false)}>
            알림 닫기
          </button>
        </>
      }
      {!showNotification &&
        <button onClick={() => setShowNotification(true)}>알림 보기</button>
      }
    </>
  );
};

export default Notification;