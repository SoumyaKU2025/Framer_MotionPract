import axios from "axios"; 

export const customFetch = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_URL,
  //   timeout: 1000,
  //   headers: {'X-Custom-Header': 'foobar'}
});

// UAT server

// export const customFetch = axios.create({
//   baseURL: "http://20.204.237.128:5005/api",
//   //   timeout: 1000,
//   //   headers: {'X-Custom-Header': 'foobar'}
// });

// production server

// export const customFetch = axios.create({
//   baseURL: "https://myahana1.ahanait.com:5005/api",
//   //   //   timeout: 1000,
//   //   //   headers: {'X-Custom-Header': 'foobar'}
// });