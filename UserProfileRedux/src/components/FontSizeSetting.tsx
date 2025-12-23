import { Type } from "lucide-react";
import { twMerge } from "tailwind-merge";
import useTranslation from "../libs/useTranslation";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { updateFontSize } from "../store/features/setting/settingSlice";
import { useLayoutEffect } from "react";

export default function FontSizeSetting() {
  console.log("폰트 사이즈 업데이트");
  const fontSize = useSelector((state: RootState) => state.setting.fontSize);
  const dispatch = useDispatch();
  const { t } = useTranslation();

  useLayoutEffect(() => {
    // settingSlice 쪽에 initialState 타입 문제로 아래 구문이 에러가 걸린다.
    // fontSize의 타입 인식을 못했기 때문(단순 문자열이 아니라서 ㅋㅋ;;)
    document.documentElement.style.fontSize = {
      small: '14px',
      medium: '16px',
      large: '18px'
    }[fontSize]
  }, [fontSize])

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Type className="text-blue-500" size={24} />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {t.fontSize.label}
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {/* const로 치환 시 string[]이 아니라 readonly tuple로 잡아준다. */}
          {/* 무조건 저걸로 바꿔준다기 보다는 타입의 추론 영역을 최대한 좁혀주는 역할이다. */}
          {/* 때문에 size의 타입은 단순 string이 아니라 유니언 리터럴 타입으로 추론된다. */}
          {(["small", "medium", "large"] as const).map(size => (
            <button
              key={size}
              className={twMerge(
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                fontSize === size
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              )}
              onClick={() => dispatch(updateFontSize(size))}
            >
              {size === 'small' ? t.fontSize.small : size === 'medium' ? t.fontSize.medium : t.fontSize.large}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
