// D1.0 Diagnostic: 3 problems, 60 minutes total, no help.
// Run with: node ~/learning-journal/dsa/d1.0-diagnostic.js
//
// Rules
// - One sitting. Start a 60 minute timer before you read Problem 1.
// - No AI, no Copilot suggestions, no Google, no LeetCode. MDN for JavaScript syntax only.
// - When the timer ends, stop, even if a problem is unfinished. Unfinished is useful data.
// - Fill in the NOTES block under each problem before you move on.

const assert = require('node:assert');

// ---------------------------------------------------------------------------
// Problem 1 (suggested 15 min): first repeated appointment id
//
// A sync job sends you a list of appointment ids in the order they arrived.
// Return the FIRST id that appears for a second time, or null if no id repeats.
// "First" means: the id whose SECOND copy shows up earliest in the list.
//
// Examples
//   [7, 3, 9, 3, 7]  -> 3     (3's second copy is at index 3, 7's is at index 4)
//   [1, 2, 3]        -> null
//
// Limits: up to 100,000 ids. Ids are integers.
// ---------------------------------------------------------------------------
function firstRepeatedId(ids) {
  // let objId={"7":0}
  // for (const id in ids) {
  //     if(objId[id]==id){
  //       objId[id]+=1
  //     }
  // }

  for(let i=1; i<= ids.length;i++){
    for(let j=0; j<i; j++){
      if(ids[j]==ids[i]){
        return ids[j]
      }
    }
  }
}

// NOTES 1
// Time taken (min):15
// Finished? (yes / partly / no):yes
// Time and space Big-O of your answer:Big-O(n^2) and Big-O(n) 
// Where did you get stuck, if anywhere: I got stuck in the approach first I wanted to do it with objects I thought about doing it on sets as well but then I used the simplest of approaches


// ---------------------------------------------------------------------------
// Problem 2 (suggested 20 min): busiest window
//
// You get the booking times for one day, in minutes since midnight, SORTED from
// earliest to latest. You also get a window length k in minutes.
// Return the largest number of bookings that fall inside any window of k minutes.
// A window starting at minute s covers times s, s+1, ..., s+k-1 (k minutes in total).
//
// Examples
//   times = [480, 485, 490, 540, 545], k = 15  -> 3   (480, 485, 490)
//   times = [600, 700, 800],           k = 60  -> 1
//
// Limits: up to 100,000 times. 1 <= k <= 1440.
// ---------------------------------------------------------------------------
function busiestWindow(times, k) {
  let count = 1;
  for(let i = 0; i<times.length; i++ ){
    for(let j = 1; j<times.length;j++ ){
      if(times[j]-times[i]<=k){
        count++
      }
    }
  }
}

// NOTES 2
// Time taken (min):10
// Finished? (yes / partly / no):partly
// Time and space Big-O of your answer:Big-O(n^2) and Big-O(n) 
// Where did you get stuck, if anywhere: I could not figure out how I can return the right count 

// ---------------------------------------------------------------------------
// Problem 3 (suggested 25 min): merge a practitioner's busy blocks
//
// You get a practitioner's busy blocks as [start, end] pairs in minutes, in ANY order.
// The end is not part of the block, so [540, 570] means 9:00 up to but not including 9:30.
// Merge blocks that overlap and return the merged blocks sorted by start.
// Blocks that only touch (one ends exactly when the next starts) stay SEPARATE.
//
// Examples
//   [[600, 630], [540, 570], [560, 590]]  -> [[540, 590], [600, 630]]
//   [[540, 570], [570, 600]]              -> [[540, 570], [570, 600]]   (they only touch)
//
// Limits: up to 100,000 blocks. start < end for every block.
// ---------------------------------------------------------------------------
function mergeBusyBlocks(blocks) {
  // your code here
}

// NOTES 3
// Time taken (min): N/A
// Finished? (yes / partly / no): no
// Time and space Big-O of your answer: N/A
// Where did you get stuck, if anywhere: Did not read the problem statement

// ---------------------------------------------------------------------------
// Visible tests (Claude has more tests it will run after you send your file).
// ---------------------------------------------------------------------------
function check(name, fn) {
  try {
    fn();
    console.log(`PASS ${name}`);
  } catch (e) {
    console.log(`FAIL ${name}: ${e.message}`);
  }
}

check('P1 example 1', () => assert.strictEqual(firstRepeatedId([7, 3, 9, 3, 7]), 3));
check('P1 example 2', () => assert.strictEqual(firstRepeatedId([1, 2, 3]), null));

check('P2 example 1', () => assert.strictEqual(busiestWindow([480, 485, 490, 540, 545], 15), 3));
check('P2 example 2', () => assert.strictEqual(busiestWindow([600, 700, 800], 60), 1));

check('P3 example 1', () =>
  assert.deepStrictEqual(mergeBusyBlocks([[600, 630], [540, 570], [560, 590]]), [[540, 590], [600, 630]]));
check('P3 example 2', () =>
  assert.deepStrictEqual(mergeBusyBlocks([[540, 570], [570, 600]]), [[540, 570], [570, 600]]));

module.exports = { firstRepeatedId, busiestWindow, mergeBusyBlocks };
