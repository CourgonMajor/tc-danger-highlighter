const scanner = document.getElementById("scanButton");
const result = document.getElementById("result");
const list = document.getElementById("findings");
scanner.addEventListener("click",async function() {
    const tabs = await chrome.tabs.query({active: true, currentWindow: true});
    const first = tabs[0].id;
    list.textContent = "";
    const answers = await chrome.scripting.executeScript({
        target: {tabId: first},
        func: function () { return document.body.innerText; }
    });
    const response = await fetch(chrome.runtime.getURL("patterns.json"));
    const db = await response.json();
    const page = scanPolicy(answers[0].result, db);
    result.textContent = "Score: " + page.score + " /10";
    
    for(const finding of page.findings){
        item = document.createElement("li");
        item.textContent = finding.category + " : " + finding.meaning;
        document.getElementById("findings").appendChild(item);
    }
    if(page.findings.length == 0){
        item = document.createElement("li");
        item.textContent = "No risky clauses found.";
        document.getElementById("findings").appendChild(item);
    }


});

