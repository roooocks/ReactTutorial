import classNames from 'classnames/bind';
import styles from './Classnames.module.css';

const Classnames = () => {
  const isLoggedIn = true;
  const cx = classNames.bind(styles);

  return (
    <>
      {/* 일반적인 사용 방법 */}
      <button className={`${styles.btn} ${isLoggedIn ? styles['is-active'] : ''}`}>
        버튼 1
      </button>

      {/* classNames 패키지 사용 방법 */}
      <button className={cx('btn', { 'is-active': !isLoggedIn })}>
        버튼 2
      </button>
    </>
  );
};

export default Classnames;