// Node class
class Node {
    constructor(new_data) {
        this.data = new_data;
        this.next = null;
        
    }
}

class myQueue {
    constructor() {
        // Initialize your data members
        this.head = null
        this.tail=this.head
        
        
    }

    isEmpty() {
        // Return true if queue is empty, else false
        return this.head===null
    }

    enqueue(x) {
        let newnode = new Node(x)
        // Add element x to rear of queue
        if(this.head ===null) {
            this.head=newnode
            this.tail=newnode
        }
        else{
        this.tail.next = newnode
        this.tail=newnode
        }
    }

    dequeue() {
        
        // Remove front element
        this.head = this.head.next
    }

    getFront() {
        // Return front element; return -1 if empty
        if(!this.head) return -1
        return this.head.data
    }

    size() {
        // Return current size of the queue
        if(this.head===null) return 0
        let count = 0
        let temp = this.head
        while(temp.next!==null){
            temp=temp.next
            count++
        }
        return count+1
    }
}
