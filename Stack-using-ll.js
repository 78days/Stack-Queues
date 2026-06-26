/* Structure of linked list Node
class Node {
    constructor(new_data) {
        this.data = new_data;
        this.next = null;
    }
}
*/
// Stack class
class myStack {
    constructor() {
        // Initialize your data members
        this.head = null
        this.tail = this.head
        
        
    }

    isEmpty() {
        // check if the stack is empty
        return this.head===null
    }

    push(x) {
        // Adds an element x at the top of the stack
        
        let newnode = new Node(x)
        newnode.next=this.head
        this.head=newnode
        
        
    }

    pop() {
        // Removes an element from the top of the stack
        if(!this.head) return null
        this.head = this.head.next
    }

    peek() {
        // Returns the top element of the stack
        // If stack is empty, return -1
        if(!this.head) return -1
        return this.head.data 
    }

    size() {
        let count = 0
        let curr = this.head
        // Returns the current size of the stack
        while(curr!==null){
            curr = curr.next
            count++;
            
        }
        return count
        
    }
}