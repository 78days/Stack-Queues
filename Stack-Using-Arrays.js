class myStack {
    constructor(n) {
        // Define Data Structures
         this.stack = []
         this.n = n
    }

    isEmpty() {
        return this.stack.length === 0
    }

    isFull() {
        return this.stack.length === this.n
    }

    push(x) {
        this.stack.push(x)
    }

    pop() {
        return this.stack.pop()
    }

    peek() {
        if(this.stack.length===0) return -1
        return this.stack[this.stack.length-1]
    }
}