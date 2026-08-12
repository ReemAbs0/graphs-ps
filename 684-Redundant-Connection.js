/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var findRedundantConnection = function (edges) {
  const n = edges.length;

  const parent = new Array(n + 1);

  // Initially, every node is its own parent
  for (let i = 1; i <= n; i++) {
    parent[i] = i;
  }

  function find(x) {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }

    return parent[x];
  }

  function union(a, b) {
    const rootA = find(a);
    const rootB = find(b);

    // Already in the same group
    if (rootA === rootB) {
      return false;
    }

    // Merge the two groups
    parent[rootB] = rootA;

    return true;
  }

  for (const [a, b] of edges) {
    if (!union(a, b)) {
      return [a, b];
    }
  }

  return [];
};
