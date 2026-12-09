class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.nodeMap = new Map();
        this.head = new Node(0,0);
        this.tail = new Node(0,0);
        this.capacity = capacity;
        //this.curCapacity = 0;
        this.head.prev = this.tail;
        this.tail.next = this.head;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if(this.nodeMap.has(key)){
            const node = this.nodeMap.get(key);
            this.remove(node);
            this.insert(node);
            return node.value
        }
        else{
            return -1;
        }
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if(this.nodeMap.has(key)){
            this.remove(this.nodeMap.get(key));
            this.nodeMap.delete(key);
        }

        const newNode = new Node(key, value);
        this.nodeMap.set(key, newNode);
        this.insert(newNode);
        //this.curCapacity += 1;

        if(this.capacity < this.nodeMap.size){
            const node = this.tail.next;
            this.nodeMap.delete(node.key)
            this.remove(node);
            //this.curCapacity -= 1;
        }
           
    }

    insert(node){
        const temp = this.head.prev;
        temp.next = node;
        node.prev = temp;
        this.head.prev = node;
        node.next = this.head;
        //this.nodeMap.set(node.key, node);
    }

    remove(node){
        node.prev.next = node.next;
        node.next.prev = node.prev;
        //this.nodeMap.delete(node.key);
    }
}

class Node{
    constructor(key, value){
        this.key = key;
        this.value = value;
        this.prev = null;
        this.next = null;
    }
}


