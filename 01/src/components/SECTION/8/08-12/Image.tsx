// import bird from "./assets/images/wildlife-9764923_1280.jpg";
import bird from "../../../../assets/images/wildlife-9764923_1280.jpg";

const Image = () => {
  return (
    <>
      {/* public/images/, src/assets/images/ 에 이미지 넣기 */}

      {/* public에서 가져올거라면 "/images/"로 시작하면 바로 가져올 수 있다. */}
      {/* <img src="/images/wildlife-9764923_1280.jpg" alt="yellow bird" /> */}

      {/* src/assets 에서 가져올거라면  */}
      {/* <img src={bird} alt="yellow bird" /> */}

      {/* CSS */}
      {/* <div className="bg"></div> */}

      {/* Tailwind => 절대 경로(public)은 괜찮으나 상대 경로(assets)는 인라인 스타일과 섞어 써야한다. */}
      {/* <div className="bg-[url(/images/wildlife-9764923_1280.jpg)] w-100 h-100"></div> */}

      <div className="w-[100px] h-[100px]" style={{ backgroundImage: `url(${bird})` }}></div>
    </>
  );
};

export default Image;