// css의 모듈 객체가 styles
// 이 객체를 모두 적용시킨다.
import styles from './CSSModule.module.css';
import Module from './Module';

const CSSModule = () => {
  return (
    <>
      {/* 이름은 저래도 겹치지 않는다. 이름이 실제로 거의 달라진다. */}
      <h1 className={styles.title}>CSSModule Component</h1>
      <h2 className='title'>Text</h2>

      <Module />
    </>
  );
};

export default CSSModule;