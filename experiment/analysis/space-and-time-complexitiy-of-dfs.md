### Time and Space Complexity in DFS

<iframe src="https://www.youtube.com/embed/_-uU3KdA1Ts" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

### Space Complexity of DFS

   - [Space complexity](https://courses.cs.northwestern.edu/311/html/space-complexity.html) is a measure of the amount of working storage an algorithm needs. That means how much memory, in the worst case, is needed at any point in the algorithm.
   - DFS needs a visited array (or set) with one entry per vertex, which takes $O(V)$ space, where $V$ is the number of vertices.
   - It also needs a stack: the call stack when DFS is written recursively, or an explicit stack in the iterative version. The recursive stack holds the vertices on the current path from the source, which can contain all $V$ vertices in the worst case (for example, when the graph is one long path).
   - So the extra space used by DFS is $O(V)$, apart from the space needed to store the graph itself.

### Time Complexity of DFS

   - In computer science, the [Time complexity](https://en.wikipedia.org/wiki/Time_complexity) is the computational complexity that describes the amount of time it takes to run an algorithm.
   - With an adjacency list, DFS visits each vertex once and scans the adjacency list of each visited vertex once. The lists together contain every edge (twice in an undirected graph), so the total work is $O(V + E)$, where $E$ is the number of edges.
   - With an adjacency matrix, finding the neighbours of a vertex means checking a whole row of $V$ entries, so DFS takes $O(V^2)$ time.
   - DFS does not try every possible path: the visited array makes sure that each vertex is explored only once.
