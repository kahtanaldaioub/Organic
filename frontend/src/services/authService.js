import API from "../api";

export const login = async (email, password) => {
  const { data } = await API.post("/auth/login", { email, password });
  return data;
};

export const register = async (name, email, password, role) => {
  const { data } = await API.post("/auth/register", {
    name,
    email,
    password,
    role,
  });
  return data;
};
