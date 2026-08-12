/**
 * @param {number[][]} graph
 * @return {number[][]}
 */
var allPathsSourceTarget = function (graph) {
  const result = [];
  const target = graph.length - 1;

  function dfs(node, path) {
    // We reached the target
    if (node === target) {
      result.push([...path]);
      return;
    }

    // Try every neighbor
    for (const neighbor of graph[node]) {
      path.push(neighbor);

      dfs(neighbor, path);

      path.pop();
    }
  }

  dfs(0, [0]);

  return result;
};
