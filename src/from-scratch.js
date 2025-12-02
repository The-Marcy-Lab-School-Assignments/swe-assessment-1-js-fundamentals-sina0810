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
  if (petBreed === '' || petName === ''){
    return `Missing information. Please provide a valid pet.`
  } else if (petBreed === 'dog' && petName === `${petName}`){
    return `I love dogs! ${petName} is so cute!`
  } else if (petBreed === 'cat' && petName === `${petName}`){
    return `I love cats! ${petName} is so cute!`
  } else if (petBreed === 'turtle' && petName === `${petName}`){
    return `Who doesn't love a good turtle? ${petName} is the tops.`
  } else if (petBreed === 'snake' && petName === `${petName}`){
    return `Not a fan, please take ${petName} and leave.`
  } else if (petBreed){
    return `What an intresting pet.`
  }
};
// ============================================
// Question 2: loopFromOneUpToAnother
// ============================================

const loopFromOneUpToAnother = () => {
  // Your code here
  
};


// ============================================
// Question 3: shoutEveryLetterForLoop
// ============================================

const shoutEveryLetterForLoop = (str) => {
  // Your code here
   if (str.length === 0) return ''
  let word = ''
  for (let i = 0; i < str.length; i++){
     word += str[i].toUpperCase() + '!\n'
  }
  return word
};

// ============================================
// Question 4: letterCaseCounts
// ============================================

const letterCaseCounts = (str) => {
  let lowercase = 0;
  let uppercase = 0;
  let neither = 0;

  for (let i = 0; i < str.length; i++){
    let char = str[i];
    
    if (/[a-z]/.test(char)) {
      lowercase++;
    } else if (/[A-Z]/.test(char)) {
      uppercase++;
    } else {
      neither++;
    }
  }

  return { lowercase, uppercase, neither };
};

// ============================================
// Question 5: getNamesOfGreedyGnomes
// ============================================

const getNamesOfGreedyGnomes = (gnomes) => {
  // Your code here
  let names = []
 if (gnomes.length === 0) return [];

 for (let i = 0; i < gnomes.length; i++){
   let stolen = gnomes[i]

 if (stolen.stolenDecorations > 1){
   names.push(stolen.name)
  }
 }
    return names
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
