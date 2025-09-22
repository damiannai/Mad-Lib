document.getElementById("mad-lib-btn").addEventListener("click", buildMadLib);
document.getElementById("mad-lib-ex").addEventListener("click", buildExample);

function buildMadLib()
{
    let pluralNoun = document.getElementById("plural-noun").value;
    let adjective = document.getElementById("adjective").value;
    let verb = document.getElementById("verb").value;
    let noun = document.getElementById("noun").value;

    let result = '"There are too many ' + pluralNoun + " on this " + adjective + ' airplane!" I screamed. "Somebody has to ' + verb + " on the " + noun + ' to solve this problem.';

    document.getElementById("result").innerHTML = result;
}

function buildExample()
{
    let result = '"There are too many <u>spills</u> on this <u>small</u> airplane!" I screamed. "Somebody has to <u>scrub</u> on the <u>floors</u> to solve this problem."'

    document.getElementById("result").innerHTML = result;
}