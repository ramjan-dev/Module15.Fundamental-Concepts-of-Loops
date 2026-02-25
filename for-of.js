const numbers = [10, 20, 30, 40];

console.log(numbers);

//for (const num of numbers ){
//console.log(num);
//}

const fruits = ["orange", " apple ", "jackfruit", "watermelon"];
//for (){

//}

for (const fruit of fruits) {
  console.log(fruit);
  console.log("I want to eat");
}

/**
 * JavaScript-এ for-of লুপ হলো Array, String, Map, Set-এর মতো Iterables-এর প্রতিটি উপাদানের (value) উপর দিয়ে সহজে লুপ চালানোর একটি আধুনিক পদ্ধতি। এটি for লুপের মতো জটিল ইনডেক্সিং বা কন্ডিশন ব্যবহার না করে সরাসরি ভ্যালু রিটার্ন করে, যা কোডকে পঠনযোগ্য (readable) করে তোলে। এটি ES6-এ চালু করা হয়েছিল
 *
 */


/**
 * 
 * কেন for-of লুপ ব্যবহার করবেন?
সহজ গঠন: ইনডেক্স (i=0) বা শর্ত (i<length) লেখার প্রয়োজন নেই.
সরাসরি ভ্যালু: সরাসরি অ্যারের প্রতিটি উপাদান পাওয়া যায়।
ব্রেক/কন্টিনিউ: break এবং continue স্টেটমেন্ট ব্যবহার করা যায়।
 */

