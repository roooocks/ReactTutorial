import { useState } from "react";

const LampComponent = () => {
  const [switchOn, setOnSwitchOn] = useState(false);

  const handleSwitch = () => {
    setOnSwitchOn((switchOn) => !switchOn)
  };

  return (
    <>
      <div className="flex justify-center my-[-5px]">
        {/* 만약 투명 이미지라면 div로 감싸서, 아니면 그냥 img로 해도 괜찮을듯? */}
        <img
          src={switchOn ? '/images/lamp_on.png' : '/images/lamp_off.png'}
          className="cursor-pointer"
          alt="램프"
          onClick={handleSwitch}
        />
      </div>
    </>
  );
};

export default LampComponent;