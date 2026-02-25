const calculateProgress = (completedLessons, totalLessons, completedAssignments, totalAssignments) => {
  if (totalLessons === 0 && totalAssignments === 0) return 0;

  const lessonProgress = totalLessons > 0 ? (completedLessons / totalLessons) * 50 : 0;
  const assignmentProgress = totalAssignments > 0 ? (completedAssignments / totalAssignments) * 50 : 0;

  return Math.round(lessonProgress + assignmentProgress);
};

module.exports = calculateProgress;
