import axios from 'axios';

// Bearer에 값 필요
export const axiosInstance = axios.create({
  baseURL: 'https://api.themoviedb.org/3/movie',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer ',
  },
});
