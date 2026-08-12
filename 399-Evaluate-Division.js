/**
 * @param {string[][]} equations
 * @param {number[]} values
 * @param {string[][]} queries
 * @return {number[]}
 */
var calcEquation = function (equations, values, queries) {
  const graph = new Map();

  // Build the graph
  for (let i = 0; i < equations.length; i++) {
    const [a, b] = equations[i];
    const value = values[i];

    if (!graph.has(a)) {
      graph.set(a, []);
    }

    if (!graph.has(b)) {
      graph.set(b, []);
    }

    graph.get(a).push([b, value]);
    graph.get(b).push([a, 1 / value]);
  }

  function dfs(current, target, product, visited) {
    if (current === target) {
      return product;
    }

    visited.add(current);

    for (const [neighbor, weight] of graph.get(current)) {
      if (visited.has(neighbor)) {
        continue;
      }

      const result = dfs(neighbor, target, product * weight, visited);

      if (result !== -1) {
        return result;
      }
    }

    return -1;
  }

  const answers = [];

  for (const [start, end] of queries) {
    // Variable does not exist
    if (!graph.has(start) || !graph.has(end)) {
      answers.push(-1.0);
      continue;
    }

    const visited = new Set();

    answers.push(dfs(start, end, 1, visited));
  }

  return answers;
};
