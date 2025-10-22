/*
  Write your functions here!

  Each function should:
  - Be exported so tests can use it
  - Follow the exact specifications
  - Pass all test cases
  - Use descriptive variable names
  - Have no linting errors
*/

// ============================================
// Question 1: petJudger
// ============================================

const petJudger = (petBreed, petName) => {
  // Your code here
  if (petBreed !== '' || petName !== ''){
    return `Missing information. Please provide a valid pet.`
  } else if (petBreed === 'dog' && petName === ''){
    return `I love dogs! ${petName} is so cute!`
  } else if (petBreed === 'cat' && petName === ''){
    return `I love cats! ${petName} is so cute!`
  } else if (petBreed === 'turtle' && petName === ''){
    return `Who doesn't love a good turtle? ${petName} is the tops.`
  } else if (petBreed === 'snake' && petName === ''){
    return `Not a fan, please take ${petName} and leave.`
  } else if (petBreed){
    return `What an intresting pet.`
  }
};

// ============================================
// Question 2: loopFromOneUpToAnother
// ============================================

const loopFromOneUpToAnother = (firstNum, secondNum) => {
  // Your code here
 
  for (let i =1; i < secondNum; i++){
  console.log(i)
  }
};


// ============================================
// Question 3: shoutEveryLetterForLoop
// ============================================

const shoutEveryLetterForLoop = (str) => {
  // Your code here
  let word = ''
  let words = word.split('')
  for (let i = 0; i < str.length; i++){
    capitalized = str.toUpperCase() + '!'
  }
};

// ============================================
// Question 4: letterCaseCounts
// ============================================

const letterCaseCounts = (str) => {
  // Your code here
  let s = {}
  for (let i = 0; i < str.length; i++){
    if(s[str[i]] === s.lowercase){
      return s.lowercasae 
    } else if (s[str[i]] === s.uppercase){
      return s.uppercase
  } else {
    return s
  }
  }
};

// ============================================
// Question 5: getNamesOfGreedyGnomes
// ============================================

const getNamesOfGreedyGnomes = (gnomes) => {
  // Your code here

};

// ============================================
// Exports
// ============================================

module.exports = {
  petJudger,
  loopFromOneUpToAnother,
  shoutEveryLetterForLoop,
  letterCaseCounts,
  getNamesOfGreedyGnomes,
};
