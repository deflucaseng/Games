class Queue {
  constructor(capacity = 500) {
    this.items = new Array(capacity);
    this.head = 0;
    this.tail = 0;
    this.count = 0;
    this.capacity = capacity;
  }

  // Add element to the end of the queue - O(1)
  enqueue(element) {
    if (this.count === this.capacity) {
      throw new Error('Queue is full');
    }
    
    this.items[this.tail] = element;
    this.tail = (this.tail + 1) % this.capacity;
    this.count++;
  }

  // Remove and return the first element - O(1)
  dequeue() {
    if (this.count === 0) {
      return undefined;
    }
    
    const item = this.items[this.head];
    this.items[this.head] = undefined; // Help garbage collection
    this.head = (this.head + 1) % this.capacity;
    this.count--;
    
    return item;
  }

  // View the first element without removing it - O(1)
  peek() {
    if (this.count === 0) {
      return undefined;
    }
    return this.items[this.head];
  }

  // Check if queue is empty - O(1)
  isEmpty() {
    return this.count === 0;
  }

  // Check if queue is full - O(1)
  isFull() {
    return this.count === this.capacity;
  }

  // Get the size of the queue - O(1)
  size() {
    return this.count;
  }

  // Clear the queue - O(1)
  clear() {
    this.head = 0;
    this.tail = 0;
    this.count = 0;
    this.items = new Array(this.capacity);
  }
}

export default Queue;