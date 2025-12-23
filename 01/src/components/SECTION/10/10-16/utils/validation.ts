export const validateEmail = (email: string) => {
  if (!email) {
    return '메일을 작성해주세요.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return '메일 형식이 맞지 않습니다.';
  }
};

export const validatePassword = (password: string) => {
  if (!password) {
    return '비밀번호를 작성해주세요.';
  }

  if (password.length < 8) {
    return '비밀번호는 8자 이상이여야 합니다.';
  }
};
