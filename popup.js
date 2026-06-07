let reportData = "";

document.getElementById("scanBtn")
.addEventListener("click", async () => {

document.getElementById("result").innerHTML =
"Scanning accessibility issues...";
    
    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });


    const results =
    await chrome.scripting.executeScript({
        target: {
            tabId: tab.id
        },
        function: scanAccessibility
    });

    reportData = JSON.stringify(
        results[0].result.resultData,
        null,
        2
    );

    document.getElementById("result")
    .innerHTML = results[0].result.html;


    const issueMap = results[0].result.resultData.issueMap;

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("click", async () => {

        const type = card.getAttribute("data-type");

        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        chrome.scripting.executeScript({
            target: { tabId: tab.id },
          func: (issueType, issueMap) => {

    let ids = issueMap[issueType];

    if (!ids || ids.length === 0) return;

    // remove previous highlights
    document.querySelectorAll("[data-access-highlight]").forEach(el => {
        el.style.outline = "";
        el.style.background = "";
        el.removeAttribute("data-access-highlight");
    });

    let firstElement = null;

    ids.forEach(id => {

        let el = document.querySelector(
            '[data-access-id="' + id + '"]'
        );

        if (el) {

            el.style.outline = "3px solid blue";
            el.style.background = "rgba(0, 123, 255, 0.15)";
            el.setAttribute("data-access-highlight", "true");

            if (!firstElement) {
                firstElement = el;
            }
        }
    });

    if (firstElement) {
        firstElement.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
},
            args: [type, issueMap]
        });

    });

});



});


document.getElementById("exportBtn")
.addEventListener("click", () => {

    const blob = new Blob(
        [reportData],
        { type: "application/json" }
    );

    const url =
    URL.createObjectURL(blob);

    const a =
    document.createElement("a");

    a.href = url;
    a.download =
    "accessibility_report.json";

    a.click();

    URL.revokeObjectURL(url);

});


function scanAccessibility() {



    let missingAlt = 0;
    let missingLang = 0;
    let emptyButtons = 0;

    let missingTitle = 0;

    let emptyLinks = 0;
    let missingH1 = 0;
    let unlabeledInputs = 0;
    let tablesWithoutHeaders = 0;

        let skippedHeadings = 0;
        let missingAriaLabels = 0;

        let highSeverity = 0;
let mediumSeverity = 0;
let lowSeverity = 0;



    
let issueMap = {};
let issueCounter = 0;

function tagElement(el, type) {

    let id = "issue-" + issueCounter++;
    el.setAttribute("data-access-id", id);

    if (!issueMap[type]) {
        issueMap[type] = [];
    }

    issueMap[type].push(id);
}



function markIssue(element, severity) {

    let color = "";

    if (severity === "high") {
        color = "3px solid red";
    }

    else if (severity === "medium") {
        color = "3px solid orange";
    }

    else if (severity === "low") {
        color = "3px solid gold";
    }

    element.style.border = color;
}

    let headings = document.querySelectorAll(
        "h1, h2, h3, h4, h5, h6"
    );

    let previousLevel = 0;

    headings.forEach(h => {

        let currentLevel = parseInt(h.tagName[1]);

        if (previousLevel !== 0) {

            if (currentLevel - previousLevel > 1) {

                skippedHeadings++;

                tagElement(h, "skippedHeadings");
markIssue(h, "medium");
            }
        }

        previousLevel = currentLevel;
    });

    // Images without alt text

    let images =
    document.querySelectorAll("img");

    images.forEach(img => {

        if (!img.hasAttribute("alt")) {

            missingAlt++;

         tagElement(img, "missingAlt");
markIssue(img, "high");

        }

    });

    // Missing lang attribute

    if (
        !document.documentElement
        .hasAttribute("lang")
    ) {

        missingLang++;

    }

    // Missing page title

    if (
        document.title.trim() === ""
    ) {

        missingTitle++;

    }

    // Missing H1

    if (
        document.querySelectorAll("h1")
        .length === 0
    ) {

        missingH1++;

    }

    // Empty links

    let links =
    document.querySelectorAll("a");

    links.forEach(link => {

        if (
            link.textContent.trim() === ""
        ) {

            emptyLinks++;

          tagElement(link, "emptyLinks");
markIssue(link, "high");

        }

    });

    // Inputs without labels
let inputs =
document.querySelectorAll("input");

inputs.forEach(input => {

    if (input.type !== "hidden") {

        let id =
        input.getAttribute("id");

        let hasLabel =
            id &&
            document.querySelector(
                'label[for="' + id + '"]'
            );

        let hasAriaLabel =
            input.hasAttribute("aria-label");

        if (!hasLabel && !hasAriaLabel) {

            unlabeledInputs++;

          tagElement(input, "unlabeledInputs");
markIssue(input, "high");
        }
    }

});

    // Tables without headers

    let tables =
    document.querySelectorAll("table");

    tables.forEach(table => {

        if (
            table.querySelectorAll("th")
            .length === 0
        ) {

            tablesWithoutHeaders++;

           tagElement(table, "tablesWithoutHeaders");
markIssue(table, "medium");

        }

    });

    // Empty buttons

  let buttons =
document.querySelectorAll("button");

buttons.forEach(btn => {

    let hasAria = btn.hasAttribute("aria-label");

    if (
        btn.textContent.trim() === "" &&
        !hasAria
    ) {

        emptyButtons++;

       tagElement(btn, "emptyButtons");
markIssue(btn, "high");
    }
});

 let totalIssues =
    missingAlt +
    missingLang +
    emptyButtons +
    missingTitle +
    emptyLinks +
    missingH1 +
    unlabeledInputs +
    tablesWithoutHeaders +
    skippedHeadings +
    missingAriaLabels;

    

       let errorCount =
    missingAlt +
    missingTitle +
    emptyButtons +
    emptyLinks +
    unlabeledInputs +
    missingAriaLabels;

let warningCount =
    missingLang +
    missingH1 +
    tablesWithoutHeaders +
    skippedHeadings;


   highSeverity =
    missingAlt +
    missingTitle +
    emptyButtons +
    emptyLinks +
    unlabeledInputs +
    missingAriaLabels;

mediumSeverity =
    missingH1 +
    skippedHeadings +
    tablesWithoutHeaders;

lowSeverity =
    missingLang;

   let score =
    100 -
    (highSeverity * 10) -
    (mediumSeverity * 5) -
    (lowSeverity * 2);

    if (score < 0) {
        score = 0;
    }


   let output = "<h3>Accessibility Report</h3>";

// SCORE CARD
output += `
<div class="card">
  <h4>Overall Score</h4>
  <p><b>${score}/100</b></p>
</div>
`;

// SEVERITY SUMMARY
output += `
<div class="card high">
  <h4>High Severity Issues</h4>
  <p>${highSeverity}</p>
</div>

<div class="card medium">
  <h4>Medium Severity Issues</h4>
  <p>${mediumSeverity}</p>
</div>

<div class="card low">
  <h4>Low Severity Issues</h4>
  <p>${lowSeverity}</p>
</div>
`;

// ERROR CARDS
output += `
<div class="card high" data-type="missingAlt">
  <h4>Missing Alt Text</h4>
  <p>${missingAlt}</p>
</div>

<div class="card high" data-type="missingTitle">
  <h4>Missing Page Title</h4>
  <p>${missingTitle}</p>
</div>

<div class="card high" data-type="emptyButtons">
  <h4>Empty Buttons</h4>
  <p>${emptyButtons}</p>
</div>

<div class="card high" data-type="missingAriaLabels">
  <h4>Missing ARIA Labels</h4>
  <p>${missingAriaLabels}</p>
</div>

<div class="card high" data-type="emptyLinks">
  <h4>Empty Links</h4>
  <p>${emptyLinks}</p>
</div>

<div class="card high" data-type="unlabeledInputs">
  <h4>Inputs Without Labels</h4>
  <p>${unlabeledInputs}</p>
</div>
`;

// WARNING CARDS
output += `
<div class="card medium" data-type="missingH1">
  <h4>Missing H1</h4>
  <p>${missingH1}</p>
</div>

<div class="card medium" data-type="skippedHeadings">
  <h4>Skipped Headings</h4>
  <p>${skippedHeadings}</p>
</div>

<div class="card medium" data-type="tablesWithoutHeaders">
  <h4>Tables Without Headers</h4>
  <p>${tablesWithoutHeaders}</p>
</div>

<div class="card low" data-type="missingLang">
  <h4>Missing Lang Attribute</h4>
  <p>${missingLang}</p>
</div>
`;
    return {
    html: output,

    resultData: {
        totalIssues: totalIssues,
        score: score,
        errorCount: errorCount,
        warningCount: warningCount,
        skippedHeadings: skippedHeadings,

        missingAlt: missingAlt,
        missingLang: missingLang,
        missingTitle: missingTitle,
        emptyButtons: emptyButtons,
        emptyLinks: emptyLinks,
        missingH1: missingH1,
        unlabeledInputs: unlabeledInputs,
        tablesWithoutHeaders: tablesWithoutHeaders,
        missingAriaLabels: missingAriaLabels,

        highSeverity: highSeverity,
        mediumSeverity: mediumSeverity,
        lowSeverity: lowSeverity,

        issueMap: issueMap
    }
};
}