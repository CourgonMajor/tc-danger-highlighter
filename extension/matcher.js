function makeWindows(text){
    const sentences = text.split(/(?<=[.!?])\s+/);
    const windows = [];
    for (let i = 0; i < sentences.length - 1; i++) {
      let pair = sentences[i] + " " + sentences[i+1];
      windows.push(pair);
    }
    return windows;
}

function countMatches(text, keywords) {
    let matches = 0;
    for(const keyword of keywords) {
        if (text.toLowerCase().includes(keyword.toLowerCase())){
            matches += 1;
        }
    }
  return matches;
}
function requiredMatches(numKeywords) {
    val = Math.ceil(numKeywords * 0.4);
    val = Math.max(val,2);
    val = Math.min(val, numKeywords);
    return val;
}
function isMatch(text, keywords) {
    if (countMatches(text,keywords) >= requiredMatches(keywords.length)){
        return true;
    }
    return false;
}
function findCategories(text, database){
    const found = [];
    for (const [category, data] of Object.entries(database)){
        for(const phrases of data.phrases){
            if (isMatch(text,phrases.keywords)){
                console.log(category)
                if(found.includes(category) == false){
                    found.push(category);
                }
            }
        }
    }
    return found;
}
function scanText(text, database){
    const found = [];
    const windows = makeWindows(text);
    
    for (const pair of windows){  
        const temp = findCategories(pair, database);
        for (const phrase of temp){
            if (found.includes(phrase) == false){
            found.push(phrase);
            }
        }
    }
    return found;
}
function findMatches(text, database){
    const found = [];
    for (const [category, data] of Object.entries(database)){
        for(const phrases of data.phrases){
            if (isMatch(text,phrases.keywords)){
                    const stats = {
                    danger : phrases.danger,
                    matches : countMatches(text,phrases.keywords),
                    category : category,
                    meaning : phrases.meaning
                }
            found.push(stats);
            }
        }
    }
    return found;
}
const rank = {high: 3, medium: 2, low: 1};
function bestPerCategory(list){
    const best = {};
    for(const finding of list){
        if (best[finding.category] == undefined){
            best[finding.category] = finding;
            }
        else if(rank[finding.danger] > rank[best[finding.category].danger]){
            best[finding.category] = finding;
        }
        else if (finding.matches > best[finding.category].matches && rank[finding.danger] >= rank[best[finding.category].danger]){
            best[finding.category] = finding;
        }
    }
    return Object.values(best);
}
function scoreFindings(list){
    let total = 0;
    const points = {high : 3, medium : 2, low : 1};
    for (const finding of list){
        total += finding[danger];
    }
}

function scoreFindings(list){
    let total = 0;
    const points = {high : 3, medium : 2, low : 1};
    for (const finding of list){
        total += points[finding.danger];
    }
    return Math.min(total,10);
}function scanPolicy(text, database){
    const windows = makeWindows(text);
    const report = [];
    for(const pair of windows){
        const temp = findMatches(pair,database);
        for(const finding of temp){
            report.push(finding);
        }
    }
    const best = bestPerCategory(report);
    const final = scoreFindings(best);
    return {score: final, findings: best};

}