// Get all student progress
export const getProgress = () => {
  return JSON.parse(localStorage.getItem("studentProgress")) || {};
};

// Save student progress
export const saveProgress = (progress) => {
  localStorage.setItem("studentProgress", JSON.stringify(progress));
};

// Get progress for a specific course
export const getCourseProgress = (courseId) => {
  const progress = getProgress();
  return progress[courseId] || null;
};

// Save progress for a specific course
export const saveCourseProgress = (courseId, score) => {
  const progress = getProgress();
  progress[courseId] = { score };
  saveProgress(progress);
};
