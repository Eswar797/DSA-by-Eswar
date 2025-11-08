export const topics = [
  {
    id: 1,
    name: 'Arrays',
    description: 'Learn about the fundamental linear data structure that stores elements in contiguous memory locations.',
    content: `Arrays are one of the most fundamental and widely used data structures in computer science. An array is a collection of elements, each identified by an array index or key. Arrays store elements in contiguous memory locations, which makes accessing elements by their index very efficient.

The power of arrays lies in their simplicity and efficiency. When you need to store a collection of similar items, arrays provide a straightforward solution. They allow you to organize data in a linear fashion, where each element can be accessed directly using its index position.

Arrays come in two main flavors: static arrays with fixed size, and dynamic arrays that can grow or shrink as needed. In many modern programming languages like JavaScript and Python, arrays are dynamic by default, automatically resizing as you add or remove elements.

One of the key advantages of arrays is random access - you can access any element directly using its index in constant time. This makes arrays ideal for scenarios where you need to frequently look up elements by their position. However, inserting or deleting elements in the middle of an array can be expensive, as it requires shifting all subsequent elements.`,
    time_complexity: 'Access: O(1), Search: O(n), Insert: O(n), Delete: O(n)',
    space_complexity: 'O(n)',
    intuition: `Think of an array as a row of numbered boxes. Each box has a unique number (index) and can hold one item. To find an item, you just need to know its box number - you can go directly to that box without opening any others. This is why accessing elements is so fast!

However, if you want to insert a new item in the middle, you need to shift all the items after it to make room. Similarly, removing an item from the middle creates a gap that needs to be filled by shifting items. This is why insertion and deletion can be slow in the middle of an array.`,
    real_world_example: `Imagine a classroom with 30 students sitting in numbered seats (1-30). The teacher can instantly call on "student in seat 15" without walking past the first 14 students - that's like array indexing!

Other real-world examples:
• Shopping lists where items are numbered
• Monthly calendar dates in a row
• Music playlist where songs are in order
• Spreadsheet columns (A, B, C, etc.)
• Parking lot spaces with numbered spots

Arrays are everywhere in software: image pixels in a row, game inventory slots, browser history, undo/redo stacks, and much more!`,
    questions: [
      {
        title: "Two Sum",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/two-sum/",
        description: "Find two numbers in array that add up to target. Master hash map technique."
      },
      {
        title: "Best Time to Buy and Sell Stock",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
        description: "Track minimum price and maximum profit. Key: one-pass algorithm."
      },
      {
        title: "Contains Duplicate",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/contains-duplicate/",
        description: "Check if array has duplicates. Learn set-based solutions."
      },
      {
        title: "Product of Array Except Self",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/product-of-array-except-self/",
        description: "Calculate products without division. Master prefix/suffix arrays."
      },
      {
        title: "Maximum Subarray (Kadane's Algorithm)",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/maximum-subarray/",
        description: "Find contiguous subarray with largest sum. Essential DP pattern."
      },
      {
        title: "Merge Intervals",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/merge-intervals/",
        description: "Merge overlapping intervals. Important sorting + merging pattern."
      },
      {
        title: "3Sum",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/3sum/",
        description: "Find all triplets that sum to zero. Master two-pointer technique."
      },
      {
        title: "Container With Most Water",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/container-with-most-water/",
        description: "Maximize water area between lines. Classic two-pointer problem."
      },
      {
        title: "Trapping Rain Water",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/trapping-rain-water/",
        description: "Calculate trapped rainwater. Advanced two-pointer/stack technique."
      },
      {
        title: "Median of Two Sorted Arrays",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
        description: "Find median in O(log(m+n)). Master binary search on arrays."
      }
    ]
  },
  {
    id: 2,
    name: 'Linked Lists',
    description: 'A linear data structure where elements are stored in nodes, each pointing to the next node in the sequence.',
    content: `A linked list is a linear data structure where elements are not stored in contiguous memory locations. Instead, each element (called a node) contains two parts: the data itself and a reference (or link) to the next node in the sequence.

Unlike arrays, linked lists don't require contiguous memory allocation. This makes them more flexible for insertions and deletions, as you don't need to shift elements around. You simply update the links between nodes.

There are several types of linked lists:
• Singly Linked List: Each node points only to the next node
• Doubly Linked List: Each node points to both next and previous nodes
• Circular Linked List: The last node points back to the first node

The main advantage of linked lists is efficient insertion and deletion at any position, especially at the beginning. The trade-off is that you lose random access - to find an element, you must traverse the list from the beginning, following the links one by one.

Linked lists are particularly useful when you don't know the size of your data in advance, or when you need to frequently insert and delete elements. They're also the foundation for implementing other data structures like stacks, queues, and hash tables.`,
    time_complexity: 'Access: O(n), Search: O(n), Insert: O(1)*, Delete: O(1)* (*at given position)',
    space_complexity: 'O(n)',
    intuition: `Imagine a treasure hunt where each clue tells you where to find the next clue. You can't skip ahead - you must follow each clue in order. That's how linked lists work! Each node is like a clue that points to the next one.

Adding a new clue (node) is easy - you just update one existing clue to point to your new one, and the new one points to whatever the old one was pointing to. No need to renumber all the clues like you would with an array!

However, if someone asks "what's the 50th clue?", you can't jump directly to it - you have to follow all 49 clues before it. This is the trade-off: easy insertion/deletion but slower access.`,
    real_world_example: `Think of a train where each car is connected to the next one. You can easily add a new car by connecting it between two existing cars (just unhook one connection and add two new connections). But to reach the 20th car, you must walk through all the previous cars first.

More examples:
• Music playlist where each song "knows" which song comes next
• Browser's back button history (doubly linked list)
• Image carousel/slideshow
• Blockchain - each block links to the previous one
• GPS navigation - route as a sequence of connected waypoints

Real application: The undo feature in text editors often uses a doubly linked list, where you can move forward (redo) or backward (undo) through changes.`,
    questions: [
      {
        title: "Reverse Linked List",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/reverse-linked-list/",
        description: "Reverse a singly linked list. Fundamental pointer manipulation."
      },
      {
        title: "Linked List Cycle",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/linked-list-cycle/",
        description: "Detect cycle using Floyd's algorithm. Master slow-fast pointer."
      },
      {
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/merge-two-sorted-lists/",
        description: "Merge two sorted linked lists. Essential merging technique."
      },
      {
        title: "Remove Nth Node From End",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
        description: "Remove node from end in one pass. Two-pointer technique."
      },
      {
        title: "Reorder List",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/reorder-list/",
        description: "Reorder L0→Ln→L1→Ln-1. Combine multiple techniques."
      },
      {
        title: "Add Two Numbers",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/add-two-numbers/",
        description: "Add two numbers represented as linked lists. Handle carry."
      },
      {
        title: "Copy List with Random Pointer",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/copy-list-with-random-pointer/",
        description: "Deep copy complex linked list. Learn hash map approach."
      },
      {
        title: "LRU Cache",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/lru-cache/",
        description: "Implement LRU cache with O(1) operations. Doubly linked list + hash map."
      },
      {
        title: "Merge K Sorted Lists",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/merge-k-sorted-lists/",
        description: "Merge k sorted lists efficiently. Use min heap or divide & conquer."
      },
      {
        title: "Reverse Nodes in K-Group",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/reverse-nodes-in-k-group/",
        description: "Reverse every k nodes. Advanced pointer manipulation."
      }
    ]
  },
  {
    id: 3,
    name: 'Binary Trees',
    description: 'A hierarchical data structure where each node has at most two children, referred to as left and right child.',
    content: `A binary tree is a hierarchical data structure in which each node has at most two children, typically referred to as the left child and right child. Trees are non-linear data structures that represent hierarchical relationships, unlike arrays and linked lists which are linear.

The topmost node is called the root, and nodes with no children are called leaves. The depth of a node is the number of edges from the root to that node, while the height of a tree is the maximum depth among all nodes.

Binary trees come in many specialized forms:
• Binary Search Tree (BST): Left child < parent < right child. Enables efficient searching.
• Complete Binary Tree: All levels are fully filled except possibly the last level, which is filled from left to right.
• Full Binary Tree: Every node has either 0 or 2 children.
• Perfect Binary Tree: All interior nodes have two children and all leaves are at the same level.

Binary search trees are particularly powerful. By maintaining the ordering property (left < parent < right), they enable efficient searching, insertion, and deletion operations, all in O(log n) time for balanced trees.

Trees are fundamental to many algorithms and applications: file systems use trees to organize directories, compilers use syntax trees to parse code, databases use B-trees for indexing, and games use decision trees for AI.`,
    time_complexity: 'Search: O(log n)* average, O(n) worst, Insert: O(log n)* average, O(n) worst, Delete: O(log n)* average (*for balanced BST)',
    space_complexity: 'O(n)',
    intuition: `Imagine your family tree - you have two parents, they each have two parents (your grandparents), and so on. That's a binary tree! The key insight is that information branches out hierarchically.

In a binary search tree, imagine playing a guessing game. You think of a number, and someone guesses. You say "higher" or "lower". Each guess eliminates half of the remaining possibilities! That's why searching is so efficient - you're dividing the problem in half at each step.

The tree structure naturally represents "either-or" decisions at each node: go left or go right. This makes it perfect for decision-making processes, file organization (folders within folders), and anything with hierarchical relationships.`,
    real_world_example: `Tournament brackets in sports are perfect examples of binary trees! In a single-elimination tournament, each match eliminates one team, and the winners advance to the next round. The final winner is at the root.

More examples:
• Company organizational chart (CEO at top, branches down)
• File system structure (folders containing subfolders)
• Decision-making flowcharts
• HTML DOM (Document Object Model) in web pages
• Expression trees in mathematics: (3 + 5) × 2 is a tree with × at root, + and 2 as children
• Game decision trees (like chess engines evaluating moves)

Real application: When you search for a name in a sorted phone book by repeatedly halving the search space, you're mentally performing a binary search tree operation!`,
    questions: [
      {
        title: "Maximum Depth of Binary Tree",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
        description: "Find tree height. Learn recursive tree traversal."
      },
      {
        title: "Invert Binary Tree",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/invert-binary-tree/",
        description: "Mirror a binary tree. Classic recursive problem."
      },
      {
        title: "Same Tree",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/same-tree/",
        description: "Check if two trees are identical. Master tree comparison."
      },
      {
        title: "Validate Binary Search Tree",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/validate-binary-search-tree/",
        description: "Verify BST property. Learn range-based validation."
      },
      {
        title: "Lowest Common Ancestor of BST",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
        description: "Find LCA in BST. Utilize BST property."
      },
      {
        title: "Binary Tree Level Order Traversal",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
        description: "Level-order traversal (BFS). Master queue-based approach."
      },
      {
        title: "Kth Smallest Element in BST",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
        description: "Find kth smallest in BST. In-order traversal technique."
      },
      {
        title: "Construct Binary Tree from Preorder and Inorder",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
        description: "Reconstruct tree from traversals. Important construction pattern."
      },
      {
        title: "Binary Tree Maximum Path Sum",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
        description: "Find maximum path sum. Complex recursive thinking."
      },
      {
        title: "Serialize and Deserialize Binary Tree",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
        description: "Convert tree to/from string. Master encoding/decoding."
      }
    ]
  },
  {
    id: 4,
    name: 'Sorting Algorithms',
    description: 'Techniques to arrange elements in a specific order, fundamental to efficient searching and data organization.',
    content: `Sorting is one of the most fundamental operations in computer science - the process of arranging elements in a specific order (ascending or descending). While it might seem simple, sorting is critical because many other algorithms depend on sorted data to work efficiently.

There are dozens of sorting algorithms, each with different characteristics and use cases:

Bubble Sort: Repeatedly steps through the list, compares adjacent elements and swaps them if they're in the wrong order. Simple but inefficient for large datasets.

Selection Sort: Finds the minimum element and places it at the beginning, then repeats for the remaining elements. Also simple but O(n²) time complexity.

Insertion Sort: Builds the sorted array one element at a time by inserting each element into its correct position. Efficient for small or nearly-sorted datasets.

Merge Sort: Divides the array into halves, recursively sorts them, and merges the sorted halves. Reliable O(n log n) performance but requires extra space.

Quick Sort: Picks a pivot element and partitions the array around it, then recursively sorts the partitions. Very fast on average but O(n²) worst case.

Heap Sort: Uses a binary heap data structure to sort elements. Guaranteed O(n log n) time without extra space.

The choice of sorting algorithm depends on factors like data size, whether data is partially sorted, memory constraints, and stability requirements (maintaining relative order of equal elements).`,
    time_complexity: 'Varies by algorithm: O(n²) for simple sorts (Bubble, Selection, Insertion), O(n log n) for efficient sorts (Merge, Heap, Quick)',
    space_complexity: 'O(1) for in-place sorts (Quick, Heap, Bubble), O(n) for merge sort',
    intuition: `Think of sorting as organizing a messy deck of cards. Different strategies exist:

• Bubble Sort: Compare pairs of cards from left to right, swapping if needed. The largest card "bubbles up" to the end. Repeat until sorted. Simple but slow!

• Quick Sort: Pick a random card (pivot), put smaller cards to the left and larger to the right. Now recursively sort the left and right piles. This "divide and conquer" is much faster!

• Merge Sort: Split the deck in half repeatedly until you have individual cards. Then merge pairs back together in sorted order. Reliable and predictable.

The key insight: trading time for space, or simplicity for efficiency. Simple algorithms are easy to understand but slow. Efficient algorithms are clever but complex.`,
    real_world_example: `Imagine organizing books on a shelf:
• By height - Bubble sort: Compare adjacent books, swap if needed
• By author - Quick sort: Pick a dividing author, separate books before/after, repeat
• By color - Insertion sort: Pick each book and slide it to the right spot

Real-world applications everywhere:
• E-commerce: Sorting products by price, rating, or popularity
• Social media: Sorting posts by time or engagement
• Contacts app: Alphabetically sorting names
• Spotify: Sorting songs by play count or duration
• File explorer: Sorting files by name, date, or size
• Search engines: Sorting results by relevance
• Leaderboards in games: Sorting players by score

Fun fact: Netflix saves millions by using sophisticated sorting algorithms to efficiently organize and recommend content to users!`,
    questions: [
      {
        title: "Sort Colors (Dutch National Flag)",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/sort-colors/",
        description: "Sort array with 3 values. Master 3-way partitioning."
      },
      {
        title: "Merge Sorted Array",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/merge-sorted-array/",
        description: "Merge two sorted arrays in-place. Learn backward merging."
      },
      {
        title: "Sort List",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/sort-list/",
        description: "Sort linked list in O(n log n). Merge sort on linked list."
      },
      {
        title: "Kth Largest Element in Array",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
        description: "Find kth largest efficiently. QuickSelect algorithm."
      },
      {
        title: "Meeting Rooms II",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/meeting-rooms-ii/",
        description: "Find minimum meeting rooms needed. Sorting + sweep line."
      },
      {
        title: "Largest Number",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/largest-number/",
        description: "Arrange numbers to form largest number. Custom comparator."
      },
      {
        title: "Valid Anagram",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/valid-anagram/",
        description: "Check if two strings are anagrams. Sorting or counting."
      },
      {
        title: "Top K Frequent Elements",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/top-k-frequent-elements/",
        description: "Find k most frequent elements. Bucket sort or heap."
      }
    ]
  },
  {
    id: 5,
    name: 'Stacks',
    description: 'A Last-In-First-Out (LIFO) data structure where elements are added and removed from the same end.',
    content: `A stack is a linear data structure that follows the Last-In-First-Out (LIFO) principle. This means the last element added to the stack will be the first one to be removed. Think of it like a stack of plates - you add plates to the top and remove them from the top.

Stacks support two primary operations:
• Push: Add an element to the top of the stack
• Pop: Remove and return the top element from the stack

Additional helpful operations include:
• Peek/Top: View the top element without removing it
• isEmpty: Check if the stack is empty
• Size: Get the number of elements in the stack

Stacks can be implemented using arrays or linked lists. Array-based implementation provides O(1) access but may require resizing, while linked list implementation offers dynamic sizing with a small overhead per element.

Stacks are incredibly useful in many scenarios: function call management (the call stack), undo mechanisms, expression evaluation, backtracking algorithms, and depth-first search in graphs. The LIFO nature makes them perfect for any scenario where you need to reverse a sequence or keep track of nested structures.`,
    time_complexity: 'Push: O(1), Pop: O(1), Peek: O(1), Search: O(n)',
    space_complexity: 'O(n)',
    intuition: `Imagine a stack of plates in a cafeteria. You can only interact with the top plate - you place new plates on top and take plates from the top. You can't remove a plate from the middle without taking off all the plates above it first!

This LIFO (Last-In-First-Out) behavior is the defining characteristic. The most recently added item is the first one to be accessed. It's like a tunnel with only one entrance - the last thing that goes in is the first thing that comes out.

The beauty of a stack is its simplicity. You only ever work with one end, which makes operations fast and predictable. This constraint is actually powerful - it forces a specific order that's useful for many algorithms.`,
    real_world_example: `Stacks are everywhere in everyday life:
• Stack of books: You add new books to the top and take books from the top
• Browser back button: Each page visit is pushed onto a stack, clicking back pops the last page
• Undo feature in editors: Each action is pushed onto a stack, undo pops the last action
• Call stack in programming: When function A calls function B, B goes on top of the stack
• Plates in a spring-loaded cafeteria dispenser: Adding/removing always happens at the top

Real software applications:
• Expression evaluation: Converting infix to postfix notation (3 + 4 × 2)
• Balanced parentheses checking: Using stack to match opening and closing brackets
• Backtracking algorithms: Like maze solving or puzzle games
• Memory management: The call stack tracks function calls and local variables
• Syntax parsing: Compilers use stacks to parse nested code structures

Try this: Open your browser and visit several pages. Each click pushes a page onto the history stack. Now click back repeatedly - you're popping from the stack!`,
    questions: [
      {
        title: "Valid Parentheses",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/valid-parentheses/",
        description: "Check balanced brackets. Classic stack application."
      },
      {
        title: "Min Stack",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/min-stack/",
        description: "Stack with O(1) getMin(). Track minimum efficiently."
      },
      {
        title: "Evaluate Reverse Polish Notation",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
        description: "Evaluate postfix expression. Stack-based calculator."
      },
      {
        title: "Daily Temperatures",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/daily-temperatures/",
        description: "Days until warmer temperature. Monotonic stack pattern."
      },
      {
        title: "Implement Queue using Stacks",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/implement-queue-using-stacks/",
        description: "Build queue with two stacks. Understand data structure conversion."
      },
      {
        title: "Largest Rectangle in Histogram",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/largest-rectangle-in-histogram/",
        description: "Find largest rectangle area. Advanced monotonic stack."
      },
      {
        title: "Decode String",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/decode-string/",
        description: "Decode nested encoded string. Stack for nested structures."
      },
      {
        title: "Asteroid Collision",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/asteroid-collision/",
        description: "Simulate asteroid collisions. Stack simulation."
      }
    ]
  },
  {
    id: 6,
    name: 'Queues',
    description: 'A First-In-First-Out (FIFO) data structure where elements are added at one end and removed from the other.',
    content: `A queue is a linear data structure that follows the First-In-First-Out (FIFO) principle. Elements are added at one end (called the rear or tail) and removed from the other end (called the front or head). Think of it like a line of people waiting - the first person to join the line is the first person to be served.

Queues support two primary operations:
• Enqueue: Add an element to the rear of the queue
• Dequeue: Remove and return the element from the front of the queue

Additional operations include:
• Front/Peek: View the front element without removing it
• isEmpty: Check if the queue is empty
• Size: Get the number of elements in the queue

There are several variations of queues:
• Simple Queue: Basic FIFO structure
• Circular Queue: The last position connects back to the first, making efficient use of space
• Priority Queue: Elements have priorities; higher priority elements are dequeued first
• Double-Ended Queue (Deque): Allows insertion and deletion at both ends

Queues can be implemented using arrays or linked lists. Circular queues are particularly efficient for array implementations as they avoid the problem of wasted space.

Queues are essential in many scenarios: task scheduling, breadth-first search in graphs, handling requests in web servers, printer job management, and any system where fairness (first-come, first-served) is important.`,
    time_complexity: 'Enqueue: O(1), Dequeue: O(1), Front: O(1), Search: O(n)',
    space_complexity: 'O(n)',
    intuition: `Think of a queue as a line of people waiting at a ticket counter. New people join at the back of the line, and people are served from the front. No cutting in line allowed - that's the FIFO (First-In-First-Out) rule!

This is the opposite of a stack. While a stack is like a tunnel with one entrance, a queue is like a tunnel with two openings - one for entering and one for exiting. This maintains the order of arrival.

The fairness property of queues is what makes them so useful. Everyone gets served in the order they arrived, which is intuitive and fair. This natural ordering is why queues appear in so many real-world systems.`,
    real_world_example: `Queues model many real-world waiting scenarios:
• Line at a coffee shop: First customer in line is served first
• Print queue: Documents sent to printer are printed in order received
• Customer service call center: Calls are answered in the order they came in
• Checkout line at a grocery store: First person to line up checks out first
• Drive-through at a fast-food restaurant: Cars are served in order of arrival

Real software applications:
• Task scheduling: Operating systems use queues to manage processes waiting for CPU time
• Breadth-First Search (BFS): Graph traversal algorithm using queue to visit nodes level by level
• Message queues: Systems like RabbitMQ or Kafka buffer messages between services
• Keyboard buffer: Keystrokes are queued and processed in order
• Web server request handling: Incoming requests are queued and processed by available workers
• Streaming services: Video frames are queued for smooth playback
• Asynchronous processing: Background jobs are queued and executed by workers

Fun fact: When you're on hold with customer support and hear "your call is important to us," you're literally waiting in a queue data structure!`,
    questions: [
      {
        title: "Implement Stack using Queues",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/implement-stack-using-queues/",
        description: "Build stack with queues. Understand data structure conversion."
      },
      {
        title: "Number of Recent Calls",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/number-of-recent-calls/",
        description: "Count recent requests. Sliding window with queue."
      },
      {
        title: "Design Circular Queue",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/design-circular-queue/",
        description: "Implement circular queue. Handle wraparound efficiently."
      },
      {
        title: "Sliding Window Maximum",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/sliding-window-maximum/",
        description: "Find max in sliding window. Monotonic deque pattern."
      },
      {
        title: "Task Scheduler",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/task-scheduler/",
        description: "Schedule tasks with cooldown. Queue + greedy approach."
      },
      {
        title: "Design Hit Counter",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/design-hit-counter/",
        description: "Count hits in time window. Queue-based time series."
      },
      {
        title: "Moving Average from Data Stream",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/moving-average-from-data-stream/",
        description: "Calculate moving average. Queue for window management."
      }
    ]
  },
  {
    id: 7,
    name: 'Hash Tables',
    description: 'A data structure that maps keys to values using a hash function for fast lookups, insertions, and deletions.',
    content: `A hash table (also called hash map or dictionary) is a data structure that implements an associative array - a structure that maps keys to values. It uses a hash function to compute an index into an array of buckets or slots, from which the desired value can be found.

The magic of hash tables lies in the hash function. This function takes a key and converts it into an array index. For example, a hash function might convert the string "apple" into the number 42, so the value associated with "apple" would be stored at index 42.

Key components:
• Hash Function: Converts keys into array indices (should be fast and distribute keys evenly)
• Buckets/Slots: Array positions where values are stored
• Collision Handling: Strategy for when multiple keys hash to the same index

Collision handling techniques:
• Chaining: Each bucket stores a linked list of all items that hash to that index
• Open Addressing: Find another empty slot using a probing sequence
• Linear Probing: Check the next slot, then the next, until finding an empty one

Hash tables provide average-case O(1) time for search, insertion, and deletion operations - making them incredibly fast! However, worst-case performance can degrade to O(n) if many collisions occur.

Hash tables are ubiquitous in software: they power database indexing, implement dictionaries in Python, objects in JavaScript, sets in most languages, caching systems, and much more.`,
    time_complexity: 'Search: O(1) average, O(n) worst, Insert: O(1) average, O(n) worst, Delete: O(1) average, O(n) worst',
    space_complexity: 'O(n)',
    intuition: `Imagine a library with books organized by call numbers. Instead of searching through every book, you use the call number to go directly to the right shelf and location. The call number is like a hash - it tells you exactly where to find what you're looking for!

The hash function is like a smart address calculator. Given a name, it instantly computes which "house number" (array index) should store that name's information. This is why lookups are so fast - no searching needed!

The challenge is collisions: what if two different keys produce the same hash (same house number)? Solutions include chaining (multiple items at the same address, like apartments) or probing (checking nearby addresses until finding an empty spot).`,
    real_world_example: `Hash tables appear in countless everyday applications:
• Dictionary/Phonebook: Look up a name to get a phone number instantly
• Library catalog system: Find a book by ISBN or title
• DNS (Domain Name System): Converts website names to IP addresses
• Spell checkers: Quickly verify if a word exists in the dictionary
• Password storage: Store hashed passwords (one-way hash functions)

Real software applications:
• Databases: Hash indexes for lightning-fast lookups
• Caching: Store frequently accessed data (like Redis, Memcached)
• Symbol tables: Compilers use hash tables to track variable names
• Routing tables: Network routers use hash tables to find packet destinations
• Duplicate detection: Check if an item exists in constant time
• Counting frequencies: Count occurrences of words, characters, etc.
• Implementing sets: Check membership in O(1) time
• Session management: Web servers store session data with session IDs as keys

Fun fact: When you type a URL in your browser, DNS uses hash tables to almost instantly convert "google.com" into an IP address, even though millions of websites exist!`,
    questions: [
      {
        title: "Two Sum",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/two-sum/",
        description: "Find pair that sums to target. Hash map for O(1) lookup."
      },
      {
        title: "Group Anagrams",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/group-anagrams/",
        description: "Group words that are anagrams. Hash map with sorted key."
      },
      {
        title: "Longest Consecutive Sequence",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/longest-consecutive-sequence/",
        description: "Find longest consecutive numbers. Hash set for O(n) solution."
      },
      {
        title: "Subarray Sum Equals K",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/subarray-sum-equals-k/",
        description: "Count subarrays with given sum. Prefix sum + hash map."
      },
      {
        title: "Valid Sudoku",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/valid-sudoku/",
        description: "Validate Sudoku board. Hash sets for constraint checking."
      },
      {
        title: "First Missing Positive",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/first-missing-positive/",
        description: "Find smallest missing positive. In-place hashing technique."
      },
      {
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
        description: "Find longest unique substring. Sliding window + hash map."
      },
      {
        title: "4Sum II",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/4sum-ii/",
        description: "Count 4-tuples with sum 0. Hash map to reduce complexity."
      },
      {
        title: "Insert Delete GetRandom O(1)",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/insert-delete-getrandom-o1/",
        description: "Design data structure with O(1) operations. Hash map + array."
      }
    ]
  },
  {
    id: 8,
    name: 'Graphs',
    description: 'A non-linear data structure consisting of vertices (nodes) connected by edges, modeling complex relationships.',
    content: `A graph is a non-linear data structure consisting of vertices (also called nodes) connected by edges. Graphs are incredibly versatile and can model a wide variety of real-world relationships and networks.

Key graph terminology:
• Vertex/Node: A fundamental unit representing an entity
• Edge: A connection between two vertices
• Directed Graph (Digraph): Edges have direction (like one-way streets)
• Undirected Graph: Edges have no direction (like two-way streets)
• Weighted Graph: Edges have associated weights/costs
• Degree: Number of edges connected to a vertex

Types of graphs:
• Tree: Connected graph with no cycles (N vertices, N-1 edges)
• Complete Graph: Every vertex connects to every other vertex
• Bipartite Graph: Vertices can be divided into two sets with edges only between sets
• Cyclic Graph: Contains at least one cycle (path that starts and ends at the same vertex)
• Acyclic Graph: No cycles present (DAG - Directed Acyclic Graph)

Graph representations:
• Adjacency Matrix: 2D array where matrix[i][j] indicates edge between vertex i and j
• Adjacency List: Array of lists, where each index stores a list of adjacent vertices
• Edge List: Simple list of all edges

Common graph algorithms:
• Depth-First Search (DFS): Explore as far as possible along each branch
• Breadth-First Search (BFS): Explore all neighbors before going deeper
• Dijkstra's Algorithm: Find shortest path in weighted graphs
• Topological Sort: Linear ordering of vertices in a DAG
• Minimum Spanning Tree: Connect all vertices with minimum total edge weight

Graphs are fundamental to modeling networks, relationships, dependencies, and connectivity in countless applications.`,
    time_complexity: 'Varies by operation and representation. Adjacency Matrix: Check edge O(1), List all edges O(V²). Adjacency List: Check edge O(V), List all edges O(E)',
    space_complexity: 'O(V + E) for adjacency list, O(V²) for adjacency matrix, where V = vertices, E = edges',
    intuition: `Think of a graph as a social network: people are vertices, and friendships are edges. Some friendships might be one-way (directed), and some might have "strength" values (weighted).

Graphs capture relationships and connections in a way that linear structures can't. A tree is a special limited type of graph (hierarchical, no cycles), but general graphs can have cycles, multiple paths between nodes, and complex interconnections.

The power of graphs is their flexibility. They can model anything with relationships: cities connected by roads, web pages linked by hyperlinks, computers in a network, dependencies between tasks, or even the plot connections in a TV series!

Key insight: Many problems that seem different are actually graph problems in disguise. Route planning? Shortest path in a graph. Task scheduling with dependencies? Topological sort. Social network analysis? Graph traversal and clustering.`,
    real_world_example: `Graphs model countless real-world networks:
• Social networks: Facebook friends, Twitter followers, LinkedIn connections
• Maps and navigation: Cities as vertices, roads as edges (Google Maps uses graphs!)
• Internet: Web pages as vertices, hyperlinks as edges
• Computer networks: Devices as vertices, connections as edges
• Flight routes: Airports as vertices, flights as edges
• Prerequisite courses: Courses as vertices, prerequisites as directed edges

Real software applications:
• Google Maps / GPS: Find shortest route using Dijkstra's or A* algorithm
• Social media friend suggestions: Graph algorithms find potential connections
• Recommendation systems: "People who bought X also bought Y" uses graph analysis
• Web crawlers: Search engines traverse the web graph
• Compiler optimization: Dependency graphs optimize code execution order
• Network routing: Routers find optimal paths for data packets
• Circuit design: Components and connections form graphs
• Game development: Pathfinding for AI characters (A* algorithm)
• Fraud detection: Analyze transaction networks for suspicious patterns
• Molecular biology: Protein interaction networks

Fun fact: The "Six Degrees of Kevin Bacon" game is literally about finding the shortest path in the Hollywood collaboration graph!`,
    questions: [
      {
        title: "Number of Islands",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/number-of-islands/",
        description: "Count connected components. Master DFS/BFS on grid."
      },
      {
        title: "Clone Graph",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/clone-graph/",
        description: "Deep copy a graph. Hash map for node mapping."
      },
      {
        title: "Course Schedule",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/course-schedule/",
        description: "Detect cycle in directed graph. Topological sort pattern."
      },
      {
        title: "Pacific Atlantic Water Flow",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
        description: "Find cells reaching both oceans. Multi-source BFS/DFS."
      },
      {
        title: "Graph Valid Tree",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/graph-valid-tree/",
        description: "Check if graph is valid tree. Union-find or DFS."
      },
      {
        title: "Network Delay Time",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/network-delay-time/",
        description: "Find time for signal to reach all nodes. Dijkstra's algorithm."
      },
      {
        title: "Word Ladder",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/word-ladder/",
        description: "Shortest transformation sequence. BFS on implicit graph."
      },
      {
        title: "Minimum Height Trees",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/minimum-height-trees/",
        description: "Find tree centers. Topological sort from leaves."
      },
      {
        title: "Alien Dictionary",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/alien-dictionary/",
        description: "Derive order from sorted words. Topological sort application."
      },
      {
        title: "Critical Connections in Network",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/critical-connections-in-a-network/",
        description: "Find bridges in graph. Tarjan's algorithm."
      }
    ]
  },
  {
    id: 9,
    name: 'Recursion',
    description: 'A programming technique where a function calls itself to solve a problem by breaking it into smaller subproblems.',
    content: `Recursion is a programming technique where a function calls itself to solve a problem. It's based on the principle of breaking down a complex problem into smaller, similar subproblems until reaching a base case that can be solved directly.

Every recursive function must have two key components:
• Base Case: The condition that stops recursion (prevents infinite loops)
• Recursive Case: The part where the function calls itself with a modified input

The process:
1. Check if we've reached the base case - if so, return the result directly
2. Otherwise, break the problem into smaller pieces
3. Call the function recursively on the smaller pieces
4. Combine the results to solve the original problem

Classic recursive examples:
• Factorial: n! = n × (n-1)!, with base case 0! = 1
• Fibonacci: fib(n) = fib(n-1) + fib(n-2), with base cases fib(0)=0, fib(1)=1
• Tree traversal: Process root, then recursively process left and right subtrees
• Binary search: Check middle element, then recursively search left or right half

Recursion vs Iteration:
Recursion is often more elegant and easier to understand for problems with natural recursive structure (like trees). However, it uses more memory (call stack) and can be slower due to function call overhead. Many recursive solutions can be converted to iterative ones using explicit stacks.

Types of recursion:
• Direct recursion: Function calls itself directly
• Indirect recursion: Function A calls function B, which calls function A
• Tail recursion: Recursive call is the last operation (can be optimized by compilers)

Recursion is fundamental to divide-and-conquer algorithms, tree and graph traversal, backtracking, and many mathematical computations.`,
    time_complexity: 'Varies greatly by algorithm. Simple recursion like factorial: O(n). Binary recursion like Fibonacci (naive): O(2ⁿ). Can be optimized with memoization.',
    space_complexity: 'O(n) for call stack depth in most cases (depth of recursion tree)',
    intuition: `Imagine you're standing between two mirrors facing each other. You see yourself, then your reflection, then the reflection of your reflection, and so on - infinite copies going smaller and smaller. That's recursion visualized!

Or think of Russian nesting dolls (Matryoshka): To open the outermost doll, you must first open all the inner dolls. To open each inner doll, you must open the dolls inside it. Eventually you reach the smallest doll (base case) which can't be opened further.

The key insight: Solve a big problem by assuming you can already solve smaller versions of the same problem. "To sort an array of 100 items, first sort arrays of 50 items." "To calculate 5!, first calculate 4!" This leap of faith is what makes recursion powerful.

Memory matters: Each recursive call adds a frame to the call stack. Deep recursion can overflow the stack. That's why base cases are crucial - they stop the infinite descent!`,
    real_world_example: `Recursion appears in many contexts:
• Fractals in nature: Tree branches split into smaller branches, which split into even smaller branches
• Russian nesting dolls: Each doll contains a smaller version of itself
• Definitions: "To understand recursion, you must first understand recursion" 😊
• File system: Folders contain files and subfolders, subfolders contain more files and folders...
• Family trees: Your ancestors are parents plus their ancestors

Real software applications:
• File system traversal: List all files in a directory and all subdirectories recursively
• JSON/XML parsing: Parse nested structures by recursively parsing sub-elements
• Tree and graph algorithms: DFS traversal is naturally recursive
• Divide and conquer algorithms: Merge sort, quick sort, binary search
• Backtracking: Sudoku solver, N-Queens problem, maze solving
• Dynamic programming: Many DP solutions are recursive with memoization
• Compilers: Parse nested expressions and function calls
• Mathematical computations: Factorial, Fibonacci, power calculation, GCD
• Permutations and combinations: Generate all possible arrangements

Fun challenge: Try explaining how recursion works without using recursion in your explanation! (It's harder than you think - recursion is a circular concept by nature!)`,
    questions: [
      {
        title: "Climbing Stairs",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/climbing-stairs/",
        description: "Count ways to climb stairs. Introduction to recursion + DP."
      },
      {
        title: "Fibonacci Number",
        difficulty: "Easy",
        link: "https://leetcode.com/problems/fibonacci-number/",
        description: "Classic recursive problem. Learn memoization."
      },
      {
        title: "Pow(x, n)",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/powx-n/",
        description: "Calculate power efficiently. Binary exponentiation."
      },
      {
        title: "Subsets",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/subsets/",
        description: "Generate all subsets. Backtracking pattern."
      },
      {
        title: "Permutations",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/permutations/",
        description: "Generate all permutations. Classic backtracking."
      },
      {
        title: "Letter Combinations of Phone Number",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
        description: "Generate combinations. Recursive exploration."
      },
      {
        title: "Generate Parentheses",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/generate-parentheses/",
        description: "Generate valid parentheses. Constrained backtracking."
      },
      {
        title: "N-Queens",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/n-queens/",
        description: "Classic backtracking problem. Constraint satisfaction."
      },
      {
        title: "Word Search",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/word-search/",
        description: "Find word in grid. DFS with backtracking."
      },
      {
        title: "Sudoku Solver",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/sudoku-solver/",
        description: "Solve Sudoku puzzle. Advanced backtracking."
      }
    ]
  },
  {
    id: 10,
    name: 'Dynamic Programming',
    description: 'An optimization technique that solves complex problems by breaking them into overlapping subproblems and storing results.',
    content: `Dynamic Programming (DP) is an algorithmic optimization technique used to solve complex problems by breaking them down into simpler overlapping subproblems. The key idea is to store the results of subproblems so that we don't have to recompute them multiple times.

DP is applicable when a problem has two key properties:
• Optimal Substructure: The optimal solution can be constructed from optimal solutions of subproblems
• Overlapping Subproblems: The same subproblems are solved multiple times

Two main approaches to DP:
1. Top-Down (Memoization): Start with the original problem and recursively break it down, storing results in a cache (usually a hash table or array). Before solving a subproblem, check if it's already been solved.

2. Bottom-Up (Tabulation): Start with the smallest subproblems and build up to the original problem, storing results in a table (usually an array). This is often more space-efficient and avoids recursion overhead.

Classic DP problems:
• Fibonacci sequence: Store previously computed values to avoid exponential recalculation
• Coin change: Find minimum coins to make an amount, or count ways to make change
• Longest Common Subsequence (LCS): Find longest sequence common to two strings
• Knapsack problem: Maximize value while staying within weight limit
• Edit distance: Minimum operations to transform one string into another
• Matrix chain multiplication: Optimal way to multiply a chain of matrices

DP vs Greedy vs Divide & Conquer:
• Greedy makes the locally optimal choice at each step (may not give global optimum)
• Divide & Conquer splits into independent subproblems
• DP splits into overlapping subproblems and reuses solutions

DP often transforms exponential-time algorithms into polynomial-time ones. For example, naive recursive Fibonacci is O(2ⁿ), but DP Fibonacci is O(n).`,
    time_complexity: 'Varies by problem. Often reduces exponential problems to polynomial: O(2ⁿ) → O(n²) or O(n). Depends on number of subproblems and time per subproblem.',
    space_complexity: 'Typically O(n) or O(n²) for storing subproblem solutions. Can often be optimized further.',
    intuition: `Imagine you're climbing stairs and want to know how many ways you can reach the top, taking 1 or 2 steps at a time. For stair 10, you could arrive from stair 8 (taking 2 steps) or stair 9 (taking 1 step). So: ways(10) = ways(9) + ways(8).

Without DP, you'd calculate ways(8) many times - once directly, and again when calculating ways(9). That's wasteful! DP says: "I've already calculated ways(8), let me just remember it."

Think of DP as being smart about not redoing work. It's like taking notes during studying - instead of re-reading the textbook every time you need information, you check your notes first. The notes are your DP table!

Key insight: If you find yourself solving the same subproblem repeatedly, DP can help. The trade-off is using extra memory (the table/cache) to save time. It's a classic space-time trade-off.`,
    real_world_example: `DP appears in many practical scenarios:
• GPS navigation: Finding shortest path with intermediate stops (Floyd-Warshall algorithm)
• Text editing: Spell check and autocorrect use edit distance (Levenshtein distance)
• Bioinformatics: DNA sequence alignment uses LCS and edit distance
• Resource allocation: Knapsack problem models budget allocation, portfolio optimization
• Game strategy: Chess engines evaluate positions using DP
• Manufacturing: Optimizing production schedules and cutting materials

Real software applications:
• Autocomplete/Autocorrect: Edit distance calculates similarity between words
• Diff tools (Git, etc.): Use LCS to find differences between files
• Image processing: Seam carving for content-aware image resizing
• Speech recognition: Viterbi algorithm for decoding speech
• Compilers: Optimize code generation using DP techniques
• E-commerce: Product recommendation systems
• Finance: Option pricing (binomial tree models)
• Network routing: Optimal path finding with various constraints
• Game development: Pathfinding with different terrain costs
• Resource management: Memory allocation, cache optimization

Fun fact: When you use "CTRL+F" to find and replace in a document, the algorithm that determines what to highlight often uses DP-based string matching algorithms!`,
    questions: [
      {
        title: "House Robber",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/house-robber/",
        description: "Max money without robbing adjacent. Classic DP pattern."
      },
      {
        title: "Coin Change",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/coin-change/",
        description: "Minimum coins for amount. Unbounded knapsack DP."
      },
      {
        title: "Longest Increasing Subsequence",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/longest-increasing-subsequence/",
        description: "Find LIS length. Classic DP with O(n log n) optimization."
      },
      {
        title: "Longest Common Subsequence",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/longest-common-subsequence/",
        description: "LCS of two strings. 2D DP fundamental problem."
      },
      {
        title: "Unique Paths",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/unique-paths/",
        description: "Count paths in grid. 2D DP introduction."
      },
      {
        title: "Jump Game",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/jump-game/",
        description: "Check if can reach end. Greedy or DP approach."
      },
      {
        title: "Decode Ways",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/decode-ways/",
        description: "Count ways to decode string. 1D DP problem."
      },
      {
        title: "Word Break",
        difficulty: "Medium",
        link: "https://leetcode.com/problems/word-break/",
        description: "Check if string can be segmented. DP with hash set."
      },
      {
        title: "Edit Distance",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/edit-distance/",
        description: "Minimum edits to transform strings. Classic 2D DP."
      },
      {
        title: "Best Time to Buy/Sell Stock IV",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/",
        description: "Max profit with k transactions. State machine DP."
      },
      {
        title: "Regular Expression Matching",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/regular-expression-matching/",
        description: "Pattern matching with . and *. Advanced 2D DP."
      },
      {
        title: "Burst Balloons",
        difficulty: "Hard",
        link: "https://leetcode.com/problems/burst-balloons/",
        description: "Maximize coins from bursting balloons. Interval DP."
      }
    ]
  }
];

