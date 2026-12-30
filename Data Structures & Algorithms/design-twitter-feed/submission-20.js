class Twitter {
    constructor() {
        this.posts = new Map();
        this.users = new Map();
        this.timestamp = 1;
    }

    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    postTweet(userId, tweetId) {
        if(!this.users.has(userId)){
            this.posts.set(userId, []);
            this.users.set(userId, new Set());
            this.users.get(userId).add(userId);
        }

        const userPosts = this.posts.get(userId);
        //console.log(userPosts);
        userPosts.push([tweetId, this.timestamp]);
        this.posts.set(userId, userPosts);
        this.timestamp += 1;
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    getNewsFeed(userId) {
        const followee = this.users.get(userId);
        if(!followee){return []}
        const maxHeap = new MaxPriorityQueue((item) => item[1]);
        for(const person of followee){
            const userPosts = this.posts.get(person);
            if(userPosts){
                for(const item of userPosts){
                    maxHeap.enqueue(item);
                }
            }
        }

        const res = [];
        while(!maxHeap.isEmpty() && res.length < 10){
            res.push(maxHeap.dequeue()[0]);
        }

        return res;
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    follow(followerId, followeeId) {
        if(!this.users.has(followerId)){
            this.users.set(followerId, new Set());
            this.users.get(followerId).add(followerId);
            this.posts.set(followerId, []);
        }
        if(!this.users.has(followeeId)){
            this.users.set(followeeId, new Set());
            this.users.get(followeeId).add(followeeId);
            this.posts.set(followeeId, []);
        }
        this.users.get(followerId).add(followeeId);
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    unfollow(followerId, followeeId) {
        this.users.get(followerId).delete(followeeId);
    }
}
