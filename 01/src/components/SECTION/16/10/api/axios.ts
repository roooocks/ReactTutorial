import axios from 'axios';

// 실제 api 폴더 위치는 src/ 에 위치한다.
// axios는 기본설정이 미리 적용된 인스턴스 객체 생성이 가능하다. axios.create면 된다.
// 이렇게 생성한걸 다른 파일에서 호출해서 사용하면 끝난다. 일일이 base url 설정할 필요가 없어서 매우 편함..
// 나중에 API 호출이 필요하다면 이렇게 분리해서 코드를 두자(get, post 같은것도 여기서 관리하면 편할 것 같은디...)
export const axiosInstance = axios.create({
  baseURL: 'http://localhost:3000',
  // ms 단위. 5초 동안 안끝나면 에러 발생
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});
