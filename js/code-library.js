// DataMorph multi-language code & complexity library (Python, JavaScript, C, C++, Pseudocode)

export const CODE_LIBRARY = {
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

  'graph-dfs': {
    key: 'graph-dfs',
    group: 'graph',
    title: 'Depth-First Search (DFS · Stack)',
    shortDesc: 'Use an explicit LIFO stack to explore each branch deep before backtracking.',
    complexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
      space: 'O(V)',
      note: 'Uses an explicit stack (or recursion call stack) and a visited set to avoid cycles.',
    },
    pseudocode: `1. Push start node onto stack
2. WHILE stack is not empty DO
3.   u <- stack.pop()
4.   IF u is already visited THEN continue
5.   Mark u visited and record u
6.   Push each unvisited neighbor v of u onto stack`,
    code: {
      python: `def dfs(graph, start):
    visited = set()
    stack = [start]
    order = []
    while stack:
        u = stack.pop()
        if u in visited:
            continue
        visited.add(u)
        order.append(u)
        for v in reversed(graph[u]):
            if v not in visited:
                stack.append(v)
    return order`,
      javascript: `function dfs(graph, start) {
  const visited = new Set();
  const stack = [start];
  const order = [];
  while (stack.length > 0) {
    const u = stack.pop();
    if (visited.has(u)) continue;
    visited.add(u);
    order.push(u);
    for (const v of [...graph[u]].reverse()) {
      if (!visited.has(v)) {
        stack.push(v);
      }
    }
  }
  return order;
}`,
      c: `void dfs(int adj[V][V], int start) {
    bool visited[V] = {false};
    int stack[V * V], top = 0;
    stack[top++] = start;
    while (top > 0) {
        int u = stack[--top];
        if (visited[u]) continue;
        visited[u] = true;
        printf("%c ", 'A' + u);
        for (int v = V - 1; v >= 0; v--) {
            if (adj[u][v] && !visited[v]) {
                stack[top++] = v;
            }
        }
    }
}`,
      cpp: `vector<int> dfs(const vector<vector<int>>& adj, int start) {
    vector<bool> visited(adj.size(), false);
    stack<int> st;
    vector<int> order;
    st.push(start);
    while (!st.empty()) {
        int u = st.top(); st.pop();
        if (visited[u]) continue;
        visited[u] = true;
        order.push_back(u);
        for (int i = (int)adj[u].size() - 1; i >= 0; i--) {
            int v = adj[u][i];
            if (!visited[v]) st.push(v);
        }
    }
    return order;
}`,
    },
  },

  'graph-bfs': {
    key: 'graph-bfs',
    group: 'graph',
    title: 'Breadth-First Search (BFS · Queue)',
    shortDesc: 'Use an explicit FIFO queue to visit nodes level by level.',
    complexity: {
      best: 'O(V + E)',
      average: 'O(V + E)',
      worst: 'O(V + E)',
      space: 'O(V)',
      note: 'Guarantees the shortest path in unweighted graphs by exploring distance layers in order.',
    },
    pseudocode: `1. Mark start visited and enqueue start
2. WHILE queue is not empty DO
3.   u <- queue.dequeue()
4.   Record u in traversal order
5.   FOR each unvisited neighbor v of u DO
6.     Mark v visited and enqueue v`,
    code: {
      python: `def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in visited:
                visited.add(v)
                queue.append(v)
    return order`,
      javascript: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];
  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    for (const v of graph[u]) {
      if (!visited.has(v)) {
        visited.add(v);
        queue.push(v);
      }
    }
  }
  return order;
}`,
      c: `void bfs(int adj[V][V], int start) {
    bool visited[V] = {false};
    int queue[V], head = 0, tail = 0;
    visited[start] = true;
    queue[tail++] = start;
    while (head < tail) {
        int u = queue[head++];
        printf("%c ", 'A' + u);
        for (int v = 0; v < V; v++) {
            if (adj[u][v] && !visited[v]) {
                visited[v] = true;
                queue[tail++] = v;
            }
        }
    }
}`,
      cpp: `vector<int> bfs(const vector<vector<int>>& adj, int start) {
    vector<bool> visited(adj.size(), false);
    queue<int> q;
    vector<int> order;
    visited[start] = true;
    q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) {
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
        }
    }
    return order;
}`,
    },
  },

  'graph-dijkstra': {
    key: 'graph-dijkstra',
    group: 'graph',
    title: "Dijkstra's Algorithm",
    shortDesc: 'Compute shortest-path distances from a source with non-negative weights.',
    complexity: {
      best: 'O((V + E) log V)',
      average: 'O((V + E) log V)',
      worst: 'O((V + E) log V)',
      space: 'O(V)',
      note: 'Greedy relaxation locks in the closest unsettled vertex on each iteration. Requires non-negative edge weights.',
    },
    pseudocode: `1. dist[v] <- INF for all v; dist[start] <- 0
2. WHILE unvisited nodes remain DO
3.   u <- unvisited node with smallest dist[u]
4.   Mark u settled
5.   FOR each neighbor (v, w) of u DO
6.     IF dist[u] + w < dist[v] THEN
7.       dist[v] <- dist[u] + w`,
    code: {
      python: `def dijkstra(graph, start):
    dist = {v: float('inf') for v in graph}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      javascript: `function dijkstra(graph, start) {
  const dist = Object.fromEntries(Object.keys(graph).map(k => [k, Infinity]));
  const settled = new Set();
  dist[start] = 0;
  while (settled.size < Object.keys(graph).length) {
    const u = minUnsettled(dist, settled);
    if (u === null) break;
    settled.add(u);
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
      }
    }
  }
  return dist;
}`,
      c: `void dijkstra(int w[V][V], int start, int dist[V]) {
    bool settled[V] = {false};
    for (int i = 0; i < V; i++) dist[i] = INF;
    dist[start] = 0;
    for (int step = 0; step < V; step++) {
        int u = minUnsettled(dist, settled);
        if (u == -1) break;
        settled[u] = true;
        for (int v = 0; v < V; v++) {
            if (w[u][v] > 0 && dist[u] + w[u][v] < dist[v]) {
                dist[v] = dist[u] + w[u][v];
            }
        }
    }
}`,
      cpp: `vector<int> dijkstra(const vector<vector<pair<int,int>>>& adj, int start) {
    vector<int> dist(adj.size(), INF);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[start] = 0;
    pq.push({0, start});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
    },
  },

  'graph-prim': {
    key: 'graph-prim',
    group: 'graph',
    title: "Prim's Algorithm (MST)",
    shortDesc: 'Grow a Minimum Spanning Tree by repeatedly picking the cheapest crossing edge.',
    complexity: {
      best: 'O((V + E) log V)',
      average: 'O((V + E) log V)',
      worst: 'O((V + E) log V)',
      space: 'O(V)',
      note: 'Always adds a minimum-weight edge connecting an in-MST vertex to an outside vertex, avoiding cycles.',
    },
    pseudocode: `1. Start MST with source node
2. WHILE MST has fewer than V nodes DO
3.   Find minimum-weight edge (u, v) crossing the cut
4.   Add v and edge (u, v) to MST
5.   Add v's outgoing edges to candidate pool`,
    code: {
      python: `def prim_mst(graph, start):
    visited = {start}
    mst = []
    edges = [(w, start, v) for v, w in graph[start]]
    heapq.heapify(edges)
    while edges and len(visited) < len(graph):
        w, u, v = heapq.heappop(edges)
        if v in visited:
            continue
        visited.add(v)
        mst.append((u, v, w))
        for nxt, nw in graph[v]:
            if nxt not in visited:
                heapq.heappush(edges, (nw, v, nxt))
    return mst`,
      javascript: `function primMST(graph, start) {
  const inMST = new Set([start]);
  const mst = [];
  while (inMST.size < Object.keys(graph).length) {
    let best = null;
    for (const u of inMST) {
      for (const [v, w] of graph[u]) {
        if (!inMST.has(v) && (!best || w < best.w)) {
          best = { u, v, w };
        }
      }
    }
    if (!best) break;
    inMST.add(best.v);
    mst.push(best);
  }
  return mst;
}`,
      c: `int primMST(int w[V][V], int start) {
    bool inMST[V] = {false};
    int total = 0;
    inMST[start] = true;
    for (int e = 0; e < V - 1; e++) {
        int u = -1, v = -1, minW = INF;
        for (int i = 0; i < V; i++) {
            if (!inMST[i]) continue;
            for (int j = 0; j < V; j++) {
                if (!inMST[j] && w[i][j] > 0 && w[i][j] < minW) {
                    minW = w[i][j]; u = i; v = j;
                }
            }
        }
        if (v == -1) break;
        inMST[v] = true;
        total += minW;
    }
    return total;
}`,
      cpp: `int primMST(const vector<vector<pair<int,int>>>& adj, int start) {
    vector<bool> inMST(adj.size(), false);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    pq.push({0, start});
    int total = 0;
    while (!pq.empty()) {
        auto [w, u] = pq.top(); pq.pop();
        if (inMST[u]) continue;
        inMST[u] = true;
        total += w;
        for (auto [v, nw] : adj[u]) {
            if (!inMST[v]) pq.push({nw, v});
        }
    }
    return total;
}`,
    },
  },

  'graph-floyd-warshall': {
    key: 'graph-floyd-warshall',
    group: 'graph',
    title: 'Floyd–Warshall',
    shortDesc: 'Compute all-pairs shortest paths via dynamic programming over pivot node k.',
    complexity: {
      best: 'O(V³)',
      average: 'O(V³)',
      worst: 'O(V³)',
      space: 'O(V²)',
      note: 'Checks whether routing through intermediate node k improves every pair (i, j). Supports negative edges (without negative cycles).',
    },
    pseudocode: `1. Initialize dist matrix from edge weights (0 on diagonal)
2. FOR k FROM 0 TO V - 1 DO
3.   FOR i FROM 0 TO V - 1 DO
4.     FOR j FROM 0 TO V - 1 DO
5.       IF dist[i][k] + dist[k][j] < dist[i][j] THEN
6.         dist[i][j] <- dist[i][k] + dist[k][j]`,
    code: {
      python: `def floyd_warshall(dist):
    n = len(dist)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return dist`,
      javascript: `function floydWarshall(dist) {
  const n = dist.length;
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }
  return dist;
}`,
      c: `void floydWarshall(int dist[V][V]) {
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
}`,
      cpp: `void floydWarshall(vector<vector<int>>& dist) {
    int n = dist.size();
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
}`,
    },
  },
};

export const ALL_CODE_KEYS = Object.keys(CODE_LIBRARY);
