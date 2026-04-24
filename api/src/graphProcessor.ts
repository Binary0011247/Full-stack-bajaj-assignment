

type AdjacencyList = Map<string, string[]>;

export const processGraphData = (data: string[]) => {
  const invalid_entries: string[] = [];
  const duplicate_edges: string[] = [];
  const processedEdges = new Set<string>();
  const adj: AdjacencyList = new Map();
  const allNodes = new Set<string>();
  const childToParent = new Map<string, string>();

  
  data.forEach((entry) => {
    const trimmed = entry.trim();
    if (!/^[A-Z]->[A-Z]$/.test(trimmed) || trimmed[0] === trimmed[3]) {
      invalid_entries.push(entry);
      return;
    }
    if (processedEdges.has(trimmed)) {
      duplicate_edges.push(trimmed);
      return;
    }
    
    const [p, c] = [trimmed[0], trimmed[3]];
    allNodes.add(p);
    allNodes.add(c);

    
    if (!childToParent.has(c)) {
      childToParent.set(c, p);
      if (!adj.has(p)) adj.set(p, []);
      adj.get(p)!.push(c);
      processedEdges.add(trimmed);
    }
  });

  const hierarchies: any[] = [];
  const summary = { total_trees: 0, total_cycles: 0, largest_tree_root: "" };
  let maxDepth = -1;

  
  const findCycle = (node: string, visited: Set<string>, recStack: Set<string>): boolean => {
    visited.add(node);
    recStack.add(node);
    for (const neighbor of (adj.get(node) || [])) {
      if (!visited.has(neighbor) && findCycle(neighbor, visited, recStack)) return true;
      else if (recStack.has(neighbor)) return true;
    }
    recStack.delete(node);
    return false;
  };

  
  const buildTree = (node: string): any => {
    const children = adj.get(node) || [];
    const tree: any = {};
    for (const child of children) tree[child] = buildTree(child);
    return tree;
  };

  const getDepth = (node: string): number => {
    const children = adj.get(node) || [];
    return children.length === 0 ? 1 : 1 + Math.max(...children.map(getDepth));
  };

  
  const processed = new Set<string>();
  allNodes.forEach(node => {
    if (processed.has(node)) return;

    
    const component = new Set<string>();
    const stack = [node];
    while(stack.length > 0) {
      const curr = stack.pop()!;
      if (!component.has(curr)) {
        component.add(curr);
        (adj.get(curr) || []).forEach(n => stack.push(n));
      }
    }

    // Check for cycle
    let hasCycle = false;
    component.forEach(n => { if (findCycle(n, new Set(), new Set())) hasCycle = true; });

    if (hasCycle) {
      summary.total_cycles++;
      hierarchies.push({ root: Array.from(component).sort()[0], tree: {}, has_cycle: true });
    } else {
      
      const root = Array.from(component).find(n => !childToParent.has(n)) || Array.from(component).sort()[0];
      const depth = getDepth(root);
      summary.total_trees++;
      if (depth > maxDepth) { maxDepth = depth; summary.largest_tree_root = root; }
      hierarchies.push({ root, tree: { [root]: buildTree(root) }, depth });
    }
    component.forEach(n => processed.add(n));
  });

  return { hierarchies, invalid_entries, duplicate_edges, summary };
};