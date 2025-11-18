export const getAdminCourses = () => {
  return JSON.parse(localStorage.getItem("adminCourses")) || [];
};

export const saveAdminCourses = (courses) => {
  localStorage.setItem("adminCourses", JSON.stringify(courses));
};
