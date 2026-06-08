// utils/auth.js

export const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
};

export const isLoggedIn = () => {
  return !!getToken();
};

export const logoutUser = (router) => {
  localStorage.removeItem("token");
  router.push("/login");
};