import Cookies from "universal-cookie";
const cookies = new Cookies();

export const setCookie = (key, content) => {
  cookies.set(key, content);
};

export const getCookie = (key) => {
  let value = cookies.get(key);
  return value;
};
export const removeCookie = (key) => {
  cookies.remove(key);
};