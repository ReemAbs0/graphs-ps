/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {number[]}
 */
var findOrder = function (numCourses, prerequisites) {
  // Build the graph
  const graph = Array.from({ length: numCourses }, () => []);

  // Count incoming edges for each course
  const indegree = new Array(numCourses).fill(0);

  for (const [course, prerequisite] of prerequisites) {
    graph[prerequisite].push(course);
    indegree[course]++;
  }

  // Courses with no prerequisites
  const queue = [];

  for (let course = 0; course < numCourses; course++) {
    if (indegree[course] === 0) {
      queue.push(course);
    }
  }

  const result = [];

  let index = 0;

  while (index < queue.length) {
    const course = queue[index];
    index++;

    result.push(course);

    // Remove this course as a prerequisite
    for (const nextCourse of graph[course]) {
      indegree[nextCourse]--;

      // This course is now ready
      if (indegree[nextCourse] === 0) {
        queue.push(nextCourse);
      }
    }
  }

  // If we couldn't take all courses, there is a cycle
  if (result.length !== numCourses) {
    return [];
  }

  return result;
};
