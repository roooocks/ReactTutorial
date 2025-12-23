import CountGroup from "./CountGroup";

// // import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// // import "./styles/index.css"
// import App from './App.tsx'
// import { StrictMode } from 'react'
// import { Provider } from 'react-redux'
// import { store } from './components/SECTION/14/01/store/store.ts'

// createRoot(document.getElementById('root')!).render(
//   // StrictMode = Wrapper 컴포넌트
//   // Wrapper 컴포넌트는 루트 컴포넌트에 제외된다.
//   // Wrapper은 다른 컴포넌트를 감싸서 추가적인 기능/검사/스타일을 추가하는 컴포넌트
//   <StrictMode>
//     {/* 이러면 App 컴포넌트에서 시작하는 모든 컴포넌트들은 store에 접근 가능 */}
//     <Provider store={store}>
//       <App />
//     </Provider>
//   </StrictMode>
// )


export default function Count() {
  return (
    <>
      <CountGroup />
    </>
  );
}
