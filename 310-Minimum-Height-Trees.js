/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var findMinHeightTrees = function (n, edges) {
  // Special case
  if (n === 1) {
    return [0];
  }

  // Build the graph
  const graph = Array.from({ length: n }, () => []);
  const degree = new Array(n).fill(0);

  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);

    degree[u]++;
    degree[v]++;
  }

  // Put all leaves into the queue
  const queue = [];

  for (let i = 0; i < n; i++) {
    if (degree[i] === 1) {
      queue.push(i);
    }
  }

  let remainingNodes = n;

  // Remove leaves layer by layer
  while (remainingNodes > 2) {
    const leavesCount = queue.length;
    remainingNodes -= leavesCount;

    for (let i = 0; i < leavesCount; i++) {
      const leaf = queue.shift();

      for (const neighbor of graph[leaf]) {
        degree[neighbor]--;

        if (degree[neighbor] === 1) {
          queue.push(neighbor);
        }
      }
    }
  }

  return queue;
};
