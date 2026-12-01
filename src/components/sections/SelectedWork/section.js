export const getVisibleProjects = (projects = []) => projects.filter((project) => project.visible !== false);
