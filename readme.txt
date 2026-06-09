Crypto Spam Filter

A lightweight Chrome extension designed to reduce the overwhelming amount of crypto spam on X (Twitter), especially in ticker searches and crypto-related feeds.

The extension detects common spam patterns such as:

Moonshot voting campaigns
VoteMarketCap promotions
CoinCommunity spam
Drainer/scam domains
Repetitive bot-generated promotional posts
Common spam phrases and call-to-actions

The goal is simple:

Spend less time scrolling through bot spam and more time finding real discussions, alpha, news, and community content.

Features
Hide Spam Mode

Completely removes detected spam posts from your view.

Pros
Cleans up the feed significantly.
Removes spam entirely.
Makes searches much easier to browse.
Cons

X uses a virtualized timeline system.

When large numbers of posts are removed (for example when searching heavily botted tickers), X occasionally recalculates the timeline position which can result in:

Scroll jumping
Feed repositioning
Occasional navigation issues

This is a limitation of how X builds and renders timelines.

The extension attempts to minimize this behaviour, but it cannot eliminate it completely without significantly reducing effectiveness.

Mark Spam Mode (Recommended)

Instead of removing spam posts, the extension replaces them with a highly visible warning card.

Pros
Most stable mode.
No timeline manipulation.
No feed jumping.
No scrolling issues.
Makes spam extremely easy to identify.
Allows you to continue scrolling naturally.

Many users find that after a few minutes they automatically ignore the red warning cards and focus only on legitimate content.

This creates a cleaner browsing experience while avoiding the technical limitations of fully removing posts.

Cons
Spam posts technically still exist in the feed.
They are visually replaced rather than removed.

For most users this is the recommended mode.

Off Mode

Disables all filtering.

Useful for:

Comparing results
Testing
Troubleshooting
Verifying detections
Why Doesn't This Extension Auto-Block Accounts?

This is the question most people ask.

The short answer:

Auto-blocking can put your X account at risk.

X places limits on how quickly accounts can perform actions such as:

Following
Unfollowing
Blocking
Muting

Crypto spam searches can easily contain hundreds or even thousands of spam accounts.

An automatic blocking system could potentially:

Trigger rate limits
Temporarily restrict your account
Force logouts
Cause anti-spam systems to flag your account
In extreme cases, result in account penalties

Because of this, the extension intentionally does not perform automatic account blocking.

The goal is to improve your browsing experience without introducing unnecessary risk to your account.

Why Not Just Block Every Spam Account?

While this sounds appealing, there are several issues:

Spam accounts are constantly replaced.
New spam accounts appear every day.
Blocking hundreds of accounts can trigger X's anti-abuse systems.
False positives can happen.

The safest approach is filtering content rather than mass-account actions.

How Detection Works

The extension scans tweets for known spam indicators.

Examples include:

Moonshot voting links
CoinCommunity links
VoteMarketCap promotions
Common scam domains
Common spam phrases
Frequently repeated bot patterns

When a tweet matches one or more indicators, the selected filter mode is applied.

No personal data is collected.

No information is sent anywhere.

Everything runs locally inside your browser.

Privacy

Crypto Spam Filter:

Does not collect data.
Does not transmit data.
Does not track users.
Does not require an account.
Does not communicate with external servers.

All filtering happens locally on your device.

Recommended Settings

For most users:

Recommended Mode

✅ Mark Spam

Reason:

Most stable experience.
No feed jumping.
No timeline issues.
Easy to visually ignore spam.
Better performance on heavily botted tickers.
Advanced Option

⚠ Hide Spam

Useful if you strongly prefer complete removal of spam posts and are willing to accept occasional feed instability caused by X's timeline system.

Disclaimer

This extension is not affiliated with X (Twitter), Moonshot, VoteMarketCap, CoinCommunity, or any cryptocurrency project.

Detection is based on known spam patterns and may occasionally produce false positives.

Always use your own judgement when evaluating content online.

Version

Version 1.0