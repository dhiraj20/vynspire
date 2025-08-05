export const getFullName = () => {
  const user = JSON.parse(localStorage.getItem("auth_user"));
  return user ? `${user.firstName} ${user.lastName}` : "Guest";
};
