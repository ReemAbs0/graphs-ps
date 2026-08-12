/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function (numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);

  // Build the graph
  for (const [course, prerequisite] of prerequisites) {
    graph[prerequisite].push(course);
  }

  // 0 = not visited
  // 1 = visiting
  // 2 = visited
  const state = new Array(numCourses).fill(0);

  function dfs(course) {
    // We found a course that is already in the current path
    if (state[course] === 1) {
      return false;
    }

    // This course was completely checked before
    if (state[course] === 2) {
      return true;
    }

    // Mark as currently visiting
    state[course] = 1;

    for (const nextCourse of graph[course]) {
      if (!dfs(nextCourse)) {
        return false;
      }
    }

    // Finished checking this course
    state[course] = 2;

    return true;
  }

  for (let course = 0; course < numCourses; course++) {
    if (!dfs(course)) {
      return false;
    }
  }

  return true;
};
