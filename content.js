const spamIndicators = [ "moonshot-listing.community", "new listing", "yieldvault", "vote for your token", "moonshot spotlight", "every vote counts", "listing:", "vote us", "vote now", "dev is live", "stream", "vote", "dont miss out on the bounties", "tap in - it all adds up", "coincommunities.live", "mycoincommunities.pages.dev", "join $", "coincommunity", ".sbs/?token=", "votemarketcap", ".xyz/?token=", ".click/?token=", ".live/?token=", "puump.sbs", "OKAI.HK" ];

const processedTweets = new WeakSet();

chrome.storage.sync.get(["filterMode"], function(result) {

const FILTER_MODE = result.filterMode || "off";

function scanVisibleTweets() {

    const tweets = document.querySelectorAll("article");

    tweets.forEach(function(tweet) {

        if (processedTweets.has(tweet)) {
            return;
        }

        processedTweets.add(tweet);

        const text = (tweet.innerText || "").toLowerCase();

        let isSpam = false;

        for (let i = 0; i < spamIndicators.length; i++) {

            if (text.includes(spamIndicators[i].toLowerCase())) {
                isSpam = true;
                break;
            }
        }

        if (!isSpam || FILTER_MODE === "off") {
    return;
}

        if (FILTER_MODE === "hide") {

            const container =
                tweet.closest('[data-testid="cellInnerDiv"]') || tweet;

            container.style.display = "none";
        }

else if (FILTER_MODE === "mark") {


if (tweet.dataset.cryptoSpamBanner) {
    return;
}

tweet.dataset.cryptoSpamBanner = "1";

const userText =
    tweet.querySelector('[data-testid="User-Name"]')?.innerText ||
    "Unknown User";

    const usernameMatch =
    userText.match(/@\S+/);

const username =
    usernameMatch
        ? usernameMatch[0]
        : "Unknown User";

tweet.innerHTML = `
    <div style="
        background:#7f1d1d;
    border:2px solid #ef4444;
    border-radius:8px;
    padding:20px;
    margin:10px auto;
    width:420px;
    max-width:90%;
    text-align:center;
    color:#fecaca;
    font-family:Arial,sans-serif;
">
        <div style="
            font-size:18px;
            font-weight:bold;
            margin-bottom:12px;
        ">
            🛡 CRYPTO SPAM DETECTED 🛡
        </div>

        <div style="
            font-size:14px;
            opacity:0.9;
        ">
            Account: ${username}
        </div>

        <div style="
            margin-top:10px;
            font-size:13px;
            opacity:0.8;
        ">
            This post was filtered by Crypto Spam Shield.
        </div>
    </div>
`;


}

    });
}

scanVisibleTweets();

window.addEventListener("scroll", function() {
    requestAnimationFrame(scanVisibleTweets);
}, { passive: true });

console.log("Crypto Filter Loaded");

chrome.storage.onChanged.addListener(function(changes) {

    if (changes.filterMode) {

        location.reload();

    }
});

});

