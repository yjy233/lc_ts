export class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val: number = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function buildList(values: number[]): ListNode | null {
  let head: ListNode | null = null;
  let curr: ListNode | null = null;

  for (const value of values) {
    const node = new ListNode(value);
    if (!head) {
      head = node;
      curr = node;
      continue;
    }
    curr!.next = node;
    curr = node;
  }

  return head;
}

export function listToArray(head: ListNode | null): number[] {
  const out: number[] = [];
  let curr = head;
  while (curr) {
    out.push(curr.val);
    curr = curr.next;
  }
  return out;
}

export class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(val: number = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

export function buildTree(values: Array<number | null>): TreeNode | null {
  if (values.length === 0 || values[0] === null) {
    return null;
  }

  const root = new TreeNode(values[0]);
  const queue: TreeNode[] = [root];
  let i = 1;

  while (queue.length > 0 && i < values.length) {
    const node = queue.shift()!;

    const leftVal = values[i++];
    if (leftVal !== undefined && leftVal !== null) {
      node.left = new TreeNode(leftVal);
      queue.push(node.left);
    }

    const rightVal = values[i++];
    if (rightVal !== undefined && rightVal !== null) {
      node.right = new TreeNode(rightVal);
      queue.push(node.right);
    }
  }

  return root;
}

export function treeToArray(root: TreeNode | null): Array<number | null> {
  if (!root) {
    return [];
  }

  const out: Array<number | null> = [];
  const queue: Array<TreeNode | null> = [root];

  while (queue.length > 0) {
    const node = queue.shift()!;
    if (!node) {
      out.push(null);
      continue;
    }
    out.push(node.val);
    queue.push(node.left);
    queue.push(node.right);
  }

  while (out.length > 0 && out[out.length - 1] === null) {
    out.pop();
  }

  return out;
}
