
class Hashmap {
    constructor( loadFactor = 0.75, capacity = 16){
        this.loadFactor = loadFactor;
        this.capacity = capacity;
        this.bucket = new Array(capacity);
    }

    hash(key){
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++){
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % 16
        }

        return hashCode;
    }

    set(key, value){
       const index = this.hash(key)
       if (!this.bucket[index]){
        this.bucket[index] = []
       }

       for(let i = 0; i < this.bucket[index].length; i++){
        let pair = this.bucket[index][i]
        if (pair[0] === key){
          return pair[1] = value
        }
       }
       this.bucket[index].push([key,value])
    


    }

    get(key){
          const index = this.hash(key)
              if (!this.bucket[index]){
        return null
       }

       for(let i = 0; i < this.bucket[index].length; i++){
        let pair = this.bucket[index][i]
        if (pair[0] === key){
          return pair[1]
        } 
    } return null;
    
    }

    has(key){
           const index = this.hash(key)
              if (!this.bucket[index]){
        return false
       }

       for(let i = 0; i < this.bucket[index].length; i++){
        let pair = this.bucket[index][i]
        if (pair[0] === key){
        return  true
        } 
    } return false;
    }

    remove(key){
        const index = this.hash(key)
              if (!this.bucket[index]){
        return false
       }

       for(let i = 0; i < this.bucket[index].length; i++){
        let pair = this.bucket[index][i]
        if (pair[0] === key){
          this.bucket[index].splice(i,1)
          return true
        } 
    } return false
    }

    length(){
       let count = 0
        for(let i = 0; i < this.bucket.length; i++){
            if (this.bucket[i]){
            for(let j = 0; j < this.bucket[i].length; j++){
                count++ 
        }
        }
    }
        return count

    }

    clear(){
        this.bucket = new Array(this.capacity)
    }

    keys(){
       let keys = []
        for(let i = 0; i < this.bucket.length; i++){
            if (this.bucket[i]){
            for(let j = 0; j < this.bucket[i].length; j++){
                keys.push(this.bucket[i][j][0])
        }
        }
    }return keys
    }

    values(){
      let values = []
        for(let i = 0; i < this.bucket.length; i++){
            if (this.bucket[i]){
            for(let j = 0; j < this.bucket[i].length; j++){
                values.push(this.bucket[i][j][1])
        }
        }
    }return values
    }

    entries(){
         let entries = []
        for(let i = 0; i < this.bucket.length; i++){
            if (this.bucket[i]){
            for(let j = 0; j < this.bucket[i].length; j++){
                entries.push(this.bucket[i][j])
        }
        }
    }return entries
    }
}

const test = new Hashmap() // or HashMap() if using a factory
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

console.log(test.entries())