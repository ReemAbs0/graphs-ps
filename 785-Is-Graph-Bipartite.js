/**
 * @param {number[][]} graph
 * @return {boolean}
 */
var isBipartite = function (graph) {
  const n = graph.length;

  // -1 means not colored yet
  const color = new Array(n).fill(-1);

  function dfs(node) {
    for (const neighbor of graph[node]) {
      // Neighbor has not been colored
      if (color[neighbor] === -1) {
        color[neighbor] = 1 - color[node];

        if (!dfs(neighbor)) {
          return false;
        }
      }

      // Neighbor has the same color
      else if (color[neighbor] === color[node]) {
        return false;
      }
    }

    return true;
  }

  // The graph may not be connected
  for (let i = 0; i < n; i++) {
    if (color[i] === -1) {
      color[i] = 0;

      if (!dfs(i)) {
        return false;
      }
    }
  }

  return true;
};
