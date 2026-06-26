class myQueue {
    constructor(n) {
        this.queue = []
        this.n=n
    }

    isEmpty() {
        // Check if queue is empty
        return this.queue.length===0
    }

    isFull() {
        // Check if full
        return this.queue.length===this.n
        
    }

    enqueue(x) {
        // Enqueue
        return this.queue.push(x)
    }

    dequeue() {
        // Dequeue
         return this.queue.shift()
    }

    getFront() {
        // Get front element
        if(this.queue.length === 0) return -1
        return this.queue[0]
    }

    getRear() {
        // Get rear element
        if(this.queue.length === 0) return -1
        return this.queue[this.queue.length-1]
    }
}