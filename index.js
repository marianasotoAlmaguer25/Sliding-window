
const complexText = `
    In the world of software development, mastering data-structures is essential! 
    A highly-motivated developer can write extraordinary, clean, and scalable code. 
    But remember... consistency always beats intensity.
`;


const findLongestWordAdvanced = (text) => {

    console.log("=== CLEANING AND PREPARING TEXT ===");



    const cleanText = text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").replace(/\s+/g, " ").trim();


    const words = cleanText.split(' ');


    let longestWordStats = {
        word: "",
        length: 0,
        position: -1
    };

    console.log(`=== STARTING SLIDING WINDOW SEARCH (${words.length} words found) ===`);


    for (let i = 0; i < words.length; i++) {
        const currentWord = words[i];


        if (currentWord.length > longestWordStats.length) {
            longestWordStats = {
                word: currentWord,
                length: currentWord.length,
                position: i + 1
            };
            console.log(` New record at window [${i}]: "${currentWord}" (${currentWord.length} letters)`);
        }
    }

    console.log("\n ANALYSIS COMPLETE ");
    return longestWordStats;
};


const result = findLongestWordAdvanced(complexText);

console.log("Final Report:", result);