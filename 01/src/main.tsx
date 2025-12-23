// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import "./styles/index.css"
import { StrictMode } from 'react'
import Router from './components/SECTION/18/13/routes/index.tsx'

{/* 이러면 App 컴포넌트에서 시작하는 모든 컴포넌트들은 store에 접근 가능 */ }
// <Provider store={store}>
//   <App />
// </Provider>

createRoot(document.getElementById('root')!).render(
  // StrictMode = Wrapper 컴포넌트
  // Wrapper 컴포넌트는 루트 컴포넌트에 제외된다.
  // Wrapper은 다른 컴포넌트를 감싸서 추가적인 기능/검사/스타일을 추가하는 컴포넌트
  // <StrictMode>
  //   <App />
  // </StrictMode>

  // Router 방식
  <StrictMode>
    <Router />
  </StrictMode>
)
