# Mod 1 Assessment - Short Response Section

Write your responses directly in this file. Follow markdown formatting guidelines.

---

## Section 1: Short Response

### Question 1
It throuws Undeafind error.  
 Because we are not console.logging the function name. We have to console.log(react), not currentStatus.
To fix this error we have to console.log(react) the name of the function. 



### Question 2
In the following code the name "Michael Jordan" will be log to the console, because in the third line: 
```bestPlayer.name = "Michael Jordan";```. We re-assigned to a diffrente name. The reason is because in our second line we decleared a variable named theGoat and set it eaquals to bestPlayer. 
```let theGOAT = bestPlayer;```, because of that we no longer see Lebron James loged into our console. 

### Question 3
The following code will log both of the names to the cnosole, because we have a code block inside of a function and we invoke it later on. Also, we created a global scope where we decreared a variable outside of out function and we invoke it inside of console.log(). 

### Question 4


### Question 5
Scope: is a value hold in a variable. So, we can use that variable later in our code anytime we want to use. We have two type of diffrente scoopes. One is called local scope, and the second one called global scope. 

We can think of local scope like our house and we don't let anyone to come into our house. However, global scope is more like to everyone, think of it like a shoping mall. 

Here is an example of how local scope is working: 
``` 
const ourHouse = ()=> {
const doorPassKey = 1234
};
```
We have a local scope here where we decleared our variable inside of the function, which means only people inside of ourHouse can have access to the passKey. 

However, global scope gives anyone access to see what value we hold in our varibale. Here is an example for it.
```
const mallLocation = 123 drive ave 
const shoppingMall = ()=>{
   const mallLocation = 123 drive ave 
};
```
Now that we decleared the varibale outside of our function everyone can see it. 

### Question 6
Modules are a separate file that hold reusable code, which can be imported later on. 

The benefits of using modules are to make your code more organized so that can be breake it down to smaller parts. That way we can improve the readability of our code. 

In our main folder we have export codes to a separate file like so: 
```
const oneDay = ()=> {
    return 'I will be successful.'
};
module.exports = Oneday
```
Here is how we can export this code to another file. 
After we write our code out as you can see at the top, we will use module.exports alng with the name of the function. 

From a separate file where we want to import our module we will import it like this: 
```
const (fileName) = require('./oneDay');
```
We'll import it by using require and the name of our function inside of parantheses. But first we have to make a variable to the file name that we want to import it from. That way we are importing from the right file. 
### Question 7
After the code run the value will be held by `fruits` will be an array of:
```
 ['apple', 'banana', 'cherry', 'date']. 
 ```
The value will be held by `fruitMinusOne` will be all the values except the last one. like this:
 ```
['apple', 'banana', 'cherry']
```

It's necessary to make a copy of our array so that way we still be able to see other elements in out fruits array. 
Since we used the .pop() method in our third line. The .pop() method removes the last element in an array and return it back. However, we made a copy of our array by using the (...) sepread operator, so we could have a copy of the original one before we use the .pop() method. 

### Question 8
I would use number data type to represent items in the cart. Because it's a number added to the cart so it will be better to use number to count it. 

I would use object data type to represent the entire shopping cart, because object store numbers, items, price at the same time. 
```
const shoppingCart = ()=>{
    cost cart = {
        item1: 5
        item1: 8
        item1: 2
        price : $50.00
        box1: ['playStation 5', 'PS 2024', 'cards']
    }
};
```
This way everything can go inside of an object. 
