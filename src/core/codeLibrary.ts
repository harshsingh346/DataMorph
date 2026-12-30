import type { CodeEntry, OperationKey } from './types';

export const CODE_LIBRARY: Record<OperationKey, CodeEntry> = {
  'stack-push': {
    key: 'stack-push',
    group: 'stack',
    title: 'Stack Push',
    shortDesc: 'Insert a new element at the top of the LIFO stack.',
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(1)',
      note: 'Pushing only writes to the top pointer (amortized O(1) for dynamic arrays).',
    },
    pseudocode: `1. IF stack is full THEN return overflow
2. top <- top + 1
3. stack[top] <- value
4. RETURN stack`,
    code: {
      python: `def push(stack, value, capacity=8):
    if len(stack) >= capacity:
        return "Overflow"
    stack.append(value)
    return stack[-1]`,
      javascript: `function push(stack, value, capacity = 8) {
  if (stack.length >= capacity) {
    return "Overflow";
  }
  stack.push(value);
  return stack[stack.length - 1];
}`,
      c: `int push(Stack *s, int value) {
    if (s->top >= MAX_SIZE - 1) {
        return -1; // Overflow
    }
    s->top = s->top + 1;
    s->data[s->top] = value;
    return value;
}`,
      cpp: `int push(vector<int>& st, int value, int cap = 8) {
    if ((int)st.size() >= cap) {
        return -1; // Overflow
    }
    st.push_back(value);
    return st.back();
}`,
    },
  },

  'stack-pop': {
    key: 'stack-pop',
    group: 'stack',
    title: 'Stack Pop',
    shortDesc: 'Remove and return the top element from the stack.',
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(1)',
      note: 'No shifting is required because removal always occurs at the top.',
    },
    pseudocode: `1. IF stack is empty THEN return underflow
2. value <- stack[top]
3. top <- top - 1
4. RETURN value`,
    code: {
      python: `def pop(stack):
    if len(stack) == 0:
        return "Underflow"
    value = stack.pop()
    return value`,
      javascript: `function pop(stack) {
  if (stack.length === 0) {
    return "Underflow";
  }
  const value = stack.pop();
  return value;
}`,
      c: `int pop(Stack *s) {
    if (s->top < 0) {
        return -1; // Underflow
    }
    int value = s->data[s->top];
    s->top = s->top - 1;
    return value;
}`,
      cpp: `int pop(vector<int>& st) {
    if (st.empty()) {
        return -1; // Underflow
    }
    int value = st.back();
    st.pop_back();
    return value;
}`,
    },
  },

  'stack-peek': {
    key: 'stack-peek',
    group: 'stack',
    title: 'Stack Peek',
    shortDesc: 'Read the top element without modifying the stack.',
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(1)',
      note: 'Direct index read at top position.',
    },
    pseudocode: `1. IF stack is empty THEN return empty
2. RETURN stack[top]`,
    code: {
      python: `def peek(stack):
    if len(stack) == 0:
        return None
    return stack[-1]`,
      javascript: `function peek(stack) {
  if (stack.length === 0) {
    return null;
  }
  return stack[stack.length - 1];
}`,
      c: `int peek(const Stack *s) {
    if (s->top < 0) {
        return -1;
    }
    return s->data[s->top];
}`,
      cpp: `int peek(const vector<int>& st) {
    if (st.empty()) {
        return -1;
    }
    return st.back();
}`,
    },
  },

  'queue-enqueue': {
    key: 'queue-enqueue',
    group: 'queue',
    title: 'Queue Enqueue',
    shortDesc: 'Add a new element at the rear of the FIFO queue.',
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(1)',
      note: 'Appends directly at the rear pointer.',
    },
    pseudocode: `1. IF queue is full THEN return overflow
2. rear <- rear + 1
3. queue[rear] <- value
4. RETURN value`,
    code: {
      python: `def enqueue(queue, value, capacity=8):
    if len(queue) >= capacity:
        return "Overflow"
    queue.append(value)
    return value`,
      javascript: `function enqueue(queue, value, capacity = 8) {
  if (queue.length >= capacity) {
    return "Overflow";
  }
  queue.push(value);
  return value;
}`,
      c: `int enqueue(Queue *q, int value) {
    if (q->size >= MAX_SIZE) {
        return -1; // Overflow
    }
    q->rear = (q->rear + 1) % MAX_SIZE;
    q->data[q->rear] = value;
    q->size++;
    return value;
}`,
      cpp: `int enqueue(deque<int>& q, int value, int cap = 8) {
    if ((int)q.size() >= cap) {
        return -1; // Overflow
    }
    q.push_back(value);
    return q.back();
}`,
    },
  },

  'queue-dequeue': {
    key: 'queue-dequeue',
    group: 'queue',
    title: 'Queue Dequeue',
    shortDesc: 'Remove and return the front element of the queue.',
    complexity: {
      best: 'O(1)*',
      average: 'O(1)*',
      worst: 'O(n)',
      space: 'O(1)',
      note: 'O(1) with circular buffer or linked list; O(n) when shifting a plain array.',
    },
    pseudocode: `1. IF queue is empty THEN return underflow
2. value <- queue[front]
3. front <- front + 1
4. RETURN value`,
    code: {
      python: `def dequeue(queue):
    if len(queue) == 0:
        return "Underflow"
    value = queue.pop(0)
    return value`,
      javascript: `function dequeue(queue) {
  if (queue.length === 0) {
    return "Underflow";
  }
  const value = queue.shift();
  return value;
}`,
      c: `int dequeue(Queue *q) {
    if (q->size == 0) {
        return -1; // Underflow
    }
    int value = q->data[q->front];
    q->front = (q->front + 1) % MAX_SIZE;
    q->size--;
    return value;
}`,
      cpp: `int dequeue(deque<int>& q) {
    if (q.empty()) {
        return -1; // Underflow
    }
    int value = q.front();
    q.pop_front();
    return value;
}`,
    },
  },

  'queue-peek': {
    key: 'queue-peek',
    group: 'queue',
    title: 'Queue Front Peek',
    shortDesc: 'Inspect the front element without removing it.',
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(1)',
      note: 'Reads the element referenced by the front pointer.',
    },
    pseudocode: `1. IF queue is empty THEN return empty
2. RETURN queue[front]`,
    code: {
      python: `def front(queue):
    if len(queue) == 0:
        return None
    return queue[0]`,
      javascript: `function front(queue) {
  if (queue.length === 0) {
    return null;
  }
  return queue[0];
}`,
      c: `int front(const Queue *q) {
    if (q->size == 0) {
        return -1;
    }
    return q->data[q->front];
}`,
      cpp: `int front(const deque<int>& q) {
    if (q.empty()) {
        return -1;
    }
    return q.front();
}`,
    },
  },

  'll-insert-head': {
    key: 'll-insert-head',
    group: 'linked-list',
    title: 'Insert at Head',
    shortDesc: 'Create a node and point it to the current head.',
    complexity: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)',
      space: 'O(1)',
      note: 'Updating head requires no traversal.',
    },
    pseudocode: `1. node <- new Node(value)
2. node.next <- head
3. head <- node`,
    code: {
      python: `def insert_head(head, value):
    node = Node(value)
    node.next = head
    head = node
    return head`,
      javascript: `function insertHead(head, value) {
  const node = new Node(value);
  node.next = head;
  head = node;
  return head;
}`,
      c: `Node* insertHead(Node* head, int value) {
    Node* node = malloc(sizeof(Node));
    node->data = value;
    node->next = head;
    head = node;
    return head;
}`,
      cpp: `Node* insertHead(Node* head, int value) {
    Node* node = new Node(value);
    node->next = head;
    head = node;
    return head;
}`,
    },
  },

  'll-insert-tail': {
    key: 'll-insert-tail',
    group: 'linked-list',
    title: 'Insert at Tail',
    shortDesc: 'Traverse to the last node and link the new node.',
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
      note: 'Without a tail pointer, you must walk through all n nodes.',
    },
    pseudocode: `1. node <- new Node(value)
2. IF head is NULL THEN RETURN node
3. curr <- head
4. WHILE curr.next is not NULL DO
5.   curr <- curr.next
6. curr.next <- node`,
    code: {
      python: `def insert_tail(head, value):
    node = Node(value)
    if head is None:
        return node
    curr = head
    while curr.next is not None:
        curr = curr.next
    curr.next = node
    return head`,
      javascript: `function insertTail(head, value) {
  const node = new Node(value);
  if (head === null) return node;
  let curr = head;
  while (curr.next !== null) {
    curr = curr.next;
  }
  curr.next = node;
  return head;
}`,
      c: `Node* insertTail(Node* head, int value) {
    Node* node = createNode(value);
    if (head == NULL) return node;
    Node* curr = head;
    while (curr->next != NULL) {
        curr = curr->next;
    }
    curr->next = node;
    return head;
}`,
      cpp: `Node* insertTail(Node* head, int value) {
    Node* node = new Node(value);
    if (!head) return node;
    Node* curr = head;
    while (curr->next != nullptr) {
        curr = curr->next;
    }
    curr->next = node;
    return head;
}`,
    },
  },

  'll-insert-at': {
    key: 'll-insert-at',
    group: 'linked-list',
    title: 'Insert at Index',
    shortDesc: 'Walk to position index - 1 and splice the new node in.',
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
      note: 'O(1) at index 0; linear traversal for interior positions.',
    },
    pseudocode: `1. IF index == 0 THEN insert at head
2. curr <- head
3. FOR step FROM 0 TO index - 2 DO
4.   curr <- curr.next
5. node.next <- curr.next
6. curr.next <- node`,
    code: {
      python: `def insert_at(head, index, value):
    if index == 0:
        return insert_head(head, value)
    curr = head
    for _ in range(index - 1):
        curr = curr.next
    node = Node(value)
    node.next = curr.next
    curr.next = node
    return head`,
      javascript: `function insertAt(head, index, value) {
  if (index === 0) return insertHead(head, value);
  let curr = head;
  for (let i = 0; i < index - 1; i++) {
    curr = curr.next;
  }
  const node = new Node(value);
  node.next = curr.next;
  curr.next = node;
  return head;
}`,
      c: `Node* insertAt(Node* head, int idx, int val) {
    if (idx == 0) return insertHead(head, val);
    Node* curr = head;
    for (int i = 0; i < idx - 1; i++) {
        curr = curr->next;
    }
    Node* node = createNode(val);
    node->next = curr->next;
    curr->next = node;
    return head;
}`,
      cpp: `Node* insertAt(Node* head, int idx, int val) {
    if (idx == 0) return insertHead(head, val);
    Node* curr = head;
    for (int i = 0; i < idx - 1; i++) {
        curr = curr->next;
    }
    Node* node = new Node(val);
    node->next = curr->next;
    curr->next = node;
    return head;
}`,
    },
  },

  'll-delete': {
    key: 'll-delete',
    group: 'linked-list',
    title: 'Delete Value',
    shortDesc: 'Locate the target node and re-link its predecessor around it.',
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
      note: 'Best case is deleting the head node immediately.',
    },
    pseudocode: `1. IF head is NULL THEN return NULL
2. IF head.data == value THEN return head.next
3. curr <- head
4. WHILE curr.next != NULL AND curr.next.data != value
5.   curr <- curr.next
6. IF curr.next != NULL THEN curr.next <- curr.next.next`,
    code: {
      python: `def delete_value(head, target):
    if head is None:
        return None
    if head.value == target:
        return head.next
    curr = head
    while curr.next and curr.next.value != target:
        curr = curr.next
    if curr.next:
        curr.next = curr.next.next
    return head`,
      javascript: `function deleteValue(head, target) {
  if (!head) return null;
  if (head.value === target) return head.next;
  let curr = head;
  while (curr.next && curr.next.value !== target) {
    curr = curr.next;
  }
  if (curr.next) {
    curr.next = curr.next.next;
  }
  return head;
}`,
      c: `Node* deleteValue(Node* head, int target) {
    if (head == NULL) return NULL;
    if (head->data == target) return head->next;
    Node* curr = head;
    while (curr->next && curr->next->data != target) {
        curr = curr->next;
    }
    if (curr->next) {
        curr->next = curr->next->next;
    }
    return head;
}`,
      cpp: `Node* deleteValue(Node* head, int target) {
    if (!head) return nullptr;
    if (head->data == target) return head->next;
    Node* curr = head;
    while (curr->next && curr->next->data != target) {
        curr = curr->next;
    }
    if (curr->next) {
        curr->next = curr->next->next;
    }
    return head;
}`,
    },
  },

  'll-search': {
    key: 'll-search',
    group: 'linked-list',
    title: 'Search Value',
    shortDesc: 'Walk sequentially from head until target is found or NULL.',
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
      note: 'Linked lists lack random access, so binary search does not apply.',
    },
    pseudocode: `1. curr <- head, idx <- 0
2. WHILE curr is not NULL DO
3.   IF curr.value == target THEN RETURN idx
4.   curr <- curr.next, idx <- idx + 1
5. RETURN -1`,
    code: {
      python: `def search(head, target):
    curr = head
    idx = 0
    while curr is not None:
        if curr.value == target:
            return idx
        curr = curr.next
        idx += 1
    return -1`,
      javascript: `function search(head, target) {
  let curr = head;
  let idx = 0;
  while (curr !== null) {
    if (curr.value === target) {
      return idx;
    }
    curr = curr.next;
    idx++;
  }
  return -1;
}`,
      c: `int search(Node* head, int target) {
    Node* curr = head;
    int idx = 0;
    while (curr != NULL) {
        if (curr->data == target) {
            return idx;
        }
        curr = curr->next;
        idx++;
    }
    return -1;
}`,
      cpp: `int search(Node* head, int target) {
    Node* curr = head;
    int idx = 0;
    while (curr != nullptr) {
        if (curr->data == target) {
            return idx;
        }
        curr = curr->next;
        idx++;
    }
    return -1;
}`,
    },
  },

  'll-traverse': {
    key: 'll-traverse',
    group: 'linked-list',
    title: 'Traverse List',
    shortDesc: 'Visit each node in sequence following next pointers.',
    complexity: {
      best: 'O(n)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
      note: 'Every node must be visited once from head to NULL.',
    },
    pseudocode: `1. curr <- head
2. WHILE curr is not NULL DO
3.   VISIT curr.value
4.   curr <- curr.next`,
    code: {
      python: `def traverse(head):
    curr = head
    result = []
    while curr is not None:
        result.append(curr.value)
        curr = curr.next
    return result`,
      javascript: `function traverse(head) {
  let curr = head;
  const result = [];
  while (curr !== null) {
    result.push(curr.value);
    curr = curr.next;
  }
  return result;
}`,
      c: `void traverse(Node* head) {
    Node* curr = head;
    while (curr != NULL) {
        printf("%d ", curr->data);
        curr = curr->next;
    }
}`,
      cpp: `vector<int> traverse(Node* head) {
    Node* curr = head;
    vector<int> result;
    while (curr != nullptr) {
        result.push_back(curr->data);
        curr = curr->next;
    }
    return result;
}`,
    },
  },

  'bst-insert': {
    key: 'bst-insert',
    group: 'bst',
    title: 'BST Insert',
    shortDesc: 'Compare left/right down the tree to place a new leaf node.',
    complexity: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(n)',
      space: 'O(h)',
      note: 'Height h is log n for balanced trees and n for skewed trees.',
    },
    pseudocode: `1. IF root is NULL THEN RETURN new Node(value)
2. IF value < root.value THEN
3.   root.left <- insert(root.left, value)
4. ELSE IF value > root.value THEN
5.   root.right <- insert(root.right, value)
6. RETURN root`,
    code: {
      python: `def insert(root, value):
    if root is None:
        return Node(value)
    if value < root.value:
        root.left = insert(root.left, value)
    elif value > root.value:
        root.right = insert(root.right, value)
    return root`,
      javascript: `function insert(root, value) {
  if (root === null) {
    return new Node(value);
  }
  if (value < root.value) {
    root.left = insert(root.left, value);
  } else if (value > root.value) {
    root.right = insert(root.right, value);
  }
  return root;
}`,
      c: `Node* insert(Node* root, int value) {
    if (root == NULL) {
        return createNode(value);
    }
    if (value < root->data) {
        root->left = insert(root->left, value);
    } else if (value > root->data) {
        root->right = insert(root->right, value);
    }
    return root;
}`,
      cpp: `Node* insert(Node* root, int value) {
    if (!root) {
        return new Node(value);
    }
    if (value < root->data) {
        root->left = insert(root->left, value);
    } else if (value > root->data) {
        root->right = insert(root->right, value);
    }
    return root;
}`,
    },
  },

  'bst-search': {
    key: 'bst-search',
    group: 'bst',
    title: 'BST Search',
    shortDesc: 'Discard half the remaining subtree at every comparison.',
    complexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(n)',
      space: 'O(1)',
      note: 'Iterative search uses constant space; recursive uses O(h) stack.',
    },
    pseudocode: `1. curr <- root
2. WHILE curr is not NULL DO
3.   IF target == curr.value THEN RETURN FOUND
4.   IF target < curr.value THEN curr <- curr.left
5.   ELSE curr <- curr.right
6. RETURN NOT FOUND`,
    code: {
      python: `def search(root, target):
    curr = root
    while curr is not None:
        if target == curr.value:
            return curr
        elif target < curr.value:
            curr = curr.left
        else:
            curr = curr.right
    return None`,
      javascript: `function search(root, target) {
  let curr = root;
  while (curr !== null) {
    if (target === curr.value) {
      return curr;
    } else if (target < curr.value) {
      curr = curr.left;
    } else {
      curr = curr.right;
    }
  }
  return null;
}`,
      c: `Node* search(Node* root, int target) {
    Node* curr = root;
    while (curr != NULL) {
        if (target == curr->data) {
            return curr;
        } else if (target < curr->data) {
            curr = curr->left;
        } else {
            curr = curr->right;
        }
    }
    return NULL;
}`,
      cpp: `Node* search(Node* root, int target) {
    Node* curr = root;
    while (curr != nullptr) {
        if (target == curr->data) {
            return curr;
        } else if (target < curr->data) {
            curr = curr->left;
        } else {
            curr = curr->right;
        }
    }
    return nullptr;
}`,
    },
  },

  'bst-delete': {
    key: 'bst-delete',
    group: 'bst',
    title: 'BST Delete',
    shortDesc: 'Remove a node handling leaf, one-child, and two-child cases.',
    complexity: {
      best: 'O(log n)',
      average: 'O(log n)',
      worst: 'O(n)',
      space: 'O(h)',
      note: 'Two-child deletions replace the node with its inorder successor.',
    },
    pseudocode: `1. Find target node recursively
2. IF 0 or 1 child THEN return the non-null child
3. ELSE find min node in right subtree (successor)
4. Copy successor.value into target node
5. Delete successor from right subtree`,
    code: {
      python: `def delete_node(root, key):
    if root is None:
        return None
    if key < root.value:
        root.left = delete_node(root.left, key)
    elif key > root.value:
        root.right = delete_node(root.right, key)
    else:
        if not root.left: return root.right
        if not root.right: return root.left
        succ = find_min(root.right)
        root.value = succ.value
        root.right = delete_node(root.right, succ.value)
    return root`,
      javascript: `function deleteNode(root, key) {
  if (!root) return null;
  if (key < root.value) {
    root.left = deleteNode(root.left, key);
  } else if (key > root.value) {
    root.right = deleteNode(root.right, key);
  } else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    const succ = findMin(root.right);
    root.value = succ.value;
    root.right = deleteNode(root.right, succ.value);
  }
  return root;
}`,
      c: `Node* deleteNode(Node* root, int key) {
    if (root == NULL) return NULL;
    if (key < root->data)
        root->left = deleteNode(root->left, key);
    else if (key > root->data)
        root->right = deleteNode(root->right, key);
    else {
        if (!root->left) return root->right;
        if (!root->right) return root->left;
        Node* succ = findMin(root->right);
        root->data = succ->data;
        root->right = deleteNode(root->right, succ->data);
    }
    return root;
}`,
      cpp: `Node* deleteNode(Node* root, int key) {
    if (!root) return nullptr;
    if (key < root->data)
        root->left = deleteNode(root->left, key);
    else if (key > root->data)
        root->right = deleteNode(root->right, key);
    else {
        if (!root->left) return root->right;
        if (!root->right) return root->left;
        Node* succ = findMin(root->right);
        root->data = succ->data;
        root->right = deleteNode(root->right, succ->data);
    }
    return root;
}`,
    },
  },

  'bst-inorder': {
    key: 'bst-inorder',
    group: 'bst',
    title: 'Inorder Traversal',
    shortDesc: 'Visit Left → Root → Right to yield sorted ascending values.',
    complexity: {
      best: 'O(n)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(h)',
      note: 'Inorder traversal always produces sorted output on a valid BST.',
    },
    pseudocode: `1. IF node is NULL THEN return
2. inorder(node.left)
3. VISIT node.value
4. inorder(node.right)`,
    code: {
      python: `def inorder(node, out):
    if node is None:
        return
    inorder(node.left, out)
    out.append(node.value)
    inorder(node.right, out)`,
      javascript: `function inorder(node, out = []) {
  if (node === null) return out;
  inorder(node.left, out);
  out.push(node.value);
  inorder(node.right, out);
  return out;
}`,
      c: `void inorder(Node* node) {
    if (node == NULL) return;
    inorder(node->left);
    printf("%d ", node->data);
    inorder(node->right);
}`,
      cpp: `void inorder(Node* node, vector<int>& out) {
    if (!node) return;
    inorder(node->left, out);
    out.push_back(node->data);
    inorder(node->right, out);
}`,
    },
  },

  'bst-preorder': {
    key: 'bst-preorder',
    group: 'bst',
    title: 'Preorder Traversal',
    shortDesc: 'Visit Root → Left → Right (ideal for cloning tree structure).',
    complexity: {
      best: 'O(n)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(h)',
      note: 'Inserting preorder output back into an empty BST recreates the same shape.',
    },
    pseudocode: `1. IF node is NULL THEN return
2. VISIT node.value
3. preorder(node.left)
4. preorder(node.right)`,
    code: {
      python: `def preorder(node, out):
    if node is None:
        return
    out.append(node.value)
    preorder(node.left, out)
    preorder(node.right, out)`,
      javascript: `function preorder(node, out = []) {
  if (node === null) return out;
  out.push(node.value);
  preorder(node.left, out);
  preorder(node.right, out);
  return out;
}`,
      c: `void preorder(Node* node) {
    if (node == NULL) return;
    printf("%d ", node->data);
    preorder(node->left);
    preorder(node->right);
}`,
      cpp: `void preorder(Node* node, vector<int>& out) {
    if (!node) return;
    out.push_back(node->data);
    preorder(node->left, out);
    preorder(node->right, out);
}`,
    },
  },

  'bst-postorder': {
    key: 'bst-postorder',
    group: 'bst',
    title: 'Postorder Traversal',
    shortDesc: 'Visit Left → Right → Root (safe bottom-up deletion order).',
    complexity: {
      best: 'O(n)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(h)',
      note: 'Children are always processed before their parent node.',
    },
    pseudocode: `1. IF node is NULL THEN return
2. postorder(node.left)
3. postorder(node.right)
4. VISIT node.value`,
    code: {
      python: `def postorder(node, out):
    if node is None:
        return
    postorder(node.left, out)
    postorder(node.right, out)
    out.append(node.value)`,
      javascript: `function postorder(node, out = []) {
  if (node === null) return out;
  postorder(node.left, out);
  postorder(node.right, out);
  out.push(node.value);
  return out;
}`,
      c: `void postorder(Node* node) {
    if (node == NULL) return;
    postorder(node->left);
    postorder(node->right);
    printf("%d ", node->data);
}`,
      cpp: `void postorder(Node* node, vector<int>& out) {
    if (!node) return;
    postorder(node->left, out);
    postorder(node->right, out);
    out.push_back(node->data);
}`,
    },
  },

  'sort-bubble': {
    key: 'sort-bubble',
    group: 'sorting',
    title: 'Bubble Sort',
    shortDesc: 'Repeatedly compare adjacent items and bubble the largest right.',
    complexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
      stable: 'Yes',
      note: 'Best case O(n) occurs with an early-exit flag on already sorted input.',
    },
    pseudocode: `1. FOR i FROM 0 TO n - 2 DO
2.   FOR j FROM 0 TO n - i - 2 DO
3.     IF arr[j] > arr[j + 1] THEN
4.       SWAP arr[j], arr[j + 1]`,
    code: {
      python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
      javascript: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`,
      c: `void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
            }
        }
    }
}`,
      cpp: `void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`,
    },
  },

  'sort-selection': {
    key: 'sort-selection',
    group: 'sorting',
    title: 'Selection Sort',
    shortDesc: 'Select the minimum remaining element and swap it into place.',
    complexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
      stable: 'No',
      note: 'Performs at most n - 1 swaps regardless of input order.',
    },
    pseudocode: `1. FOR i FROM 0 TO n - 2 DO
2.   minIdx <- i
3.   FOR j FROM i + 1 TO n - 1 DO
4.     IF arr[j] < arr[minIdx] THEN minIdx <- j
5.   SWAP arr[i], arr[minIdx]`,
    code: {
      python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
      javascript: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
      c: `void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        int tmp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = tmp;
    }
}`,
      cpp: `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        swap(arr[i], arr[minIdx]);
    }
}`,
    },
  },

  'sort-insertion': {
    key: 'sort-insertion',
    group: 'sorting',
    title: 'Insertion Sort',
    shortDesc: 'Shift larger sorted items right to insert each key into position.',
    complexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
      space: 'O(1)',
      stable: 'Yes',
      note: 'Very fast on nearly sorted data and small subarrays.',
    },
    pseudocode: `1. FOR i FROM 1 TO n - 1 DO
2.   key <- arr[i], j <- i - 1
3.   WHILE j >= 0 AND arr[j] > key DO
4.     arr[j + 1] <- arr[j]; j <- j - 1
5.   arr[j + 1] <- key`,
    code: {
      python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
      javascript: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
      c: `void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
      cpp: `void insertionSort(vector<int>& arr) {
    for (int i = 1; i < (int)arr.size(); i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
    },
  },

  'search-linear': {
    key: 'search-linear',
    group: 'searching',
    title: 'Linear Search',
    shortDesc: 'Inspect each array element sequentially until the target matches.',
    complexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(1)',
      note: 'Works on unsorted arrays with zero preprocessing.',
    },
    pseudocode: `1. FOR i FROM 0 TO n - 1 DO
2.   IF arr[i] == target THEN RETURN i
3. RETURN -1`,
    code: {
      python: `def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`,
      javascript: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}`,
      c: `int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`,
      cpp: `int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`,
    },
  },

  'search-binary': {
    key: 'search-binary',
    group: 'searching',
    title: 'Binary Search',
    shortDesc: 'Halve a sorted search interval on every comparison.',
    complexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)',
      space: 'O(1)',
      note: 'Requires the input array to be sorted in ascending order.',
    },
    pseudocode: `1. low <- 0, high <- n - 1
2. WHILE low <= high DO
3.   mid <- (low + high) // 2
4.   IF arr[mid] == target THEN RETURN mid
5.   IF arr[mid] < target THEN low <- mid + 1
6.   ELSE high <- mid - 1
7. RETURN -1`,
    code: {
      python: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
      javascript: `function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return -1;
}`,
      c: `int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}`,
      cpp: `int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}`,
    },
  },
};

export const ALL_CODE_KEYS: OperationKey[] = Object.keys(CODE_LIBRARY) as OperationKey[];
