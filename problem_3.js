function calculateAiCost(tokensUsed) {
 
    if(typeof tokensUsed !== 'number' || tokensUsed < 0){
        return "Invalid"
    }

    const extraToken = (tokensUsed-500);
    if (extraToken<=0){
    return 0;
    }
    const totalCost=Math.floor(extraToken/100)*5;
    return totalCost;
    
}

console.log (calculateAiCost(680));
console.log (calculateAiCost(700));

