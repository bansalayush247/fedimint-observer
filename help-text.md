# Help text for sign-off (issue #169)

Generated from `fmo_frontend_react/src/features/help/lib/`. Each entry is the text of one "i" popover; entries used as a tour step say so.

## Home page

### Public Federations

`federations` · step of the home tour

Statistics cover only public federations listed on this Observer.

A federation is active while enough of its guardians answer the observer for consensus, and offline when fewer do. Shut-down federations are counted in neither.

### BTC Custodied

`custody` · step of the home tour

BTC reported by active public federations on this Observer. Offline and shut-down federations are left out, so this can drop without any BTC moving.

The line shows the last seven days, one point per UTC day. The percentage compares two days a week apart on which every active federation reported.

### Weekly Volume

`weeklyVolume` · step of the home tour

Value moved by transactions in public federations over the last seven days, with the number of transactions below it.

The line is the rolling seven-day volume, and the percentage compares it with a week earlier. One payment can cause several Fedimint transactions, so these count federation activity, not payments.

### Lifetime Volume

`lifetimeVolume` · step of the home tour

Value moved by every transaction this Observer has recorded in public federations, with the number of transactions below it.

The bars show the last 12 completed UTC months, and the percentage compares the two latest.

### Total assets

`totalAssets` · step of the home tour

BTC the federation holds on-chain for its users, as this Observer records it.

A federation reads "Awaiting balance" until the observer has read its wallet.

### Activity, last 7 days

`activity` · step of the home tour

One pair of bars per UTC day, with today on the right.

Every federation in the list is drawn to the same scale, so taller bars mean a busier federation.

- **Transactions**: How many transactions the federation processed that day.
- **Volume**: The value those transactions moved.

### Name

`name`

The name the federation gives itself, with a badge when its state needs a second look.

- **Warning icon**: Some guardians, or too many for consensus, are not answering the observer.
- **Migrating**: The federation announced a successor and a date after which it shuts down.
- **Shuts down**: The federation announced an expiry date.
- **Presumed shut down**: The federation is offline and no guardian has answered for at least 30 days, and the observer polled it in at least 90% of the full hours of the last 30 days, however long the silence. Silence alone is not enough: the observer may have been down. It is then listed as shut down.

### Observed session dates

`sessionDates`

Estimated times of the first and last sessions this observer recorded, not announced start or shutdown dates.

### Reading the list

`list`

One row per federation. Select a row for its guardians, gateways and activity.

- **Name**: The name the federation gives itself, with a badge when its state needs a second look.
- **Total assets**: BTC the federation holds on-chain for its users, as this Observer records it.
- **Transactions**: Blue bars: transactions per UTC day over the last seven days, today on the right.
- **Volume**: Green bars: the value those transactions moved. All rows share one scale.

## Federation pages: header, overview, reliability, activity, UTXOs, wallet assets, config

### Federation status

`status` · step of the federation tour

A federation is run by a group of guardians and keeps working while a set number of them, the consensus threshold, agree. The status compares that threshold with the guardians that answered the observer in the last 5 minutes.

It is the observer's view from its own polls, not proof that the federation is up or down.

- **Online**: More guardians answer the observer than consensus needs, or a federation's only guardian does.
- **Degraded**: Exactly as many guardians answer the observer as consensus needs, in a federation with more than one.
- **Offline**: Fewer guardians answer the observer than consensus needs.
- **Network**: The Bitcoin network the federation runs on.
- **Federation ID**: A unique identifier derived from the federation's configuration. Names can repeat; the ID cannot.

Link: [How federations work](https://fedimint.org/guardians/how-federations-work)

### Infrastructure health

`infrastructure`

How the federation's guardians are doing right now. The figures come from the observer's own status polls.

The observer normally asks every guardian for its status once a minute. When no guardian of a federation has answered for a day it asks every 10 minutes, and after a week every 30.

"Live" means this page loaded the figures less than three minutes ago; "Stale" means they are older and may not show current problems. A guardian's last answer can be older than either.

### Reachable

`reachable` · step of the federation tour

Guardians that answered the observer's status request in the last 5 minutes, out of all guardians in the federation's config.

### Reachability vs threshold

`threshold` · step of the federation tour

Guardians answering the observer against the consensus threshold: the number of guardians that must agree for the federation to process transactions.

Spare is how many more can stop answering before the threshold is missed. This is the observer's view only, not proof the federation is up or down.

Link: [How federations work](https://fedimint.org/guardians/how-federations-work)

### Manifold Guardian assignments

`manifold` · step of the federation tour

Which Manifold Guardian identity runs each guardian, from signed assignments the federation publishes in its consensus metadata.

One identity can run several guardians, and one operator several identities.

### Last answer

`lastAnswer`

The latest status request any guardian answered.

The observer normally asks every guardian for its status once a minute. When no guardian of a federation has answered for a day it asks every 10 minutes, and after a week every 30.

### Attention

`attention`

What the observer thinks needs a look right now, most severe first: guardians that do not answer, trail the others in sessions or Bitcoin block height, announced a shutdown, or are reported as disconnected by their peers.

Select a message about one guardian to open its details.

### Guardian availability

`availability` · step of the federation tour

Share of the observed time in which each guardian answered the observer. Each block is one period of the selected range, oldest on the left; the percentage on the right covers the whole range.

This is an estimate: each status poll counts for the time until the next one was due.

Offline means the guardian did not answer the observer; it is not by itself a federation failure.

- **≥ 98%**: Answered for nearly all of the observed time.
- **90–98%**: Did not answer for some of it.
- **Below 90%**: Did not answer for more than a tenth of it.
- **Offline**: Answered no poll in that period.
- **Not polled**: The observer has no polls for that period.

### Modules

`modules`

The Fedimint modules this federation runs, by kind: mint issues ecash, wallet holds the on-chain bitcoin and ln connects to Lightning; a v2 suffix marks the newer version of a module.

The tabs above depend on them: a federation without a Lightning module has no gateways tab.

Link: [How federations work](https://fedimint.org/guardians/how-federations-work)

### Confirmations required

`confirmations`

Bitcoin confirmations an on-chain deposit needs before the federation credits it. "N/A" means the federation's config does not state it.

### Invite link

`invite` · step of the federation tour

Scan the code or copy the invite into a Fedimint wallet to join this federation.

The invite is hidden while the observer sees no guardian online, and once the federation has announced a shutdown, even a future one. When the guardian check itself failed, the invite can still be shown, with a warning.

Link: [Fedimint wallets](https://fedimint.org/wallets)

### Historical reachability

`reachability` · step of the federation tour

Guardians answering the observer's polls, averaged over each period: a guardian that answered for half of the observed time counts as half.

The consensus threshold is drawn for reference. An average does not show how many guardians answered at the same moment, so a line above it is no proof that the federation could process transactions.

### Offline periods

`offlinePeriods` · step of the federation tour

Runs of back-to-back time slots in which the observer polled a guardian and got no answer at all: two or more hourly slots in the 24-hour and 7-day ranges, one or more daily slots in the 30-day range.

The latest slot can still be in progress, so a run can cover less time than its slots suggest. A slot without polls ends a run, and an ongoing run has no end yet.

### Latency over time

`latency` · step of the federation tour

Mean response time of one guardian's status answers per period, measured from the observer.

It includes the network path between the observer and the guardian, so a slow figure is not always the guardian's fault.

### Total volume and transactions

`activityTotal` · step of the federation tour

Volume is the value moved by the transactions the observer has recorded for this federation, without the days the outlier filter leaves out. Switch the metric to see how many transactions there were.

Some payments, like Lightning payments, cause more than one Fedimint transaction, so this counts federation activity, not payments.

### Daily activity

`activityChart` · step of the federation tour

One point per UTC day: the value moved that day, or the number of transactions.

- **Moving average**: Adds a line that averages the last 7 or 30 days.
- **Log scale**: For transactions: a base-10 logarithmic axis, so quiet and busy days both stay readable. Zeros are replaced with a small value.
- **Filter extreme outliers**: For volume: leaves out days more than 10 times the 95th percentile.

### Wallet UTXO inventory

`utxos` · step of the federation tour

A UTXO is an unspent Bitcoin output: the coins the federation's wallet holds on-chain. The observer rebuilds the list from the federation's history and compares it, output by output, with what the guardians' own wallets list.

Results may change while the observer's history is catching up.

- **Guardians**: One dot per compared guardian: green when it lists the output as spendable or as unconfirmed change, amber when it lists it in another state, hollow when it does not list it.
- **Verified**: Enough guardians list the output as spendable, and it matches the observer's history.
- **Pending**: Not settled yet: part of a withdrawal or its change that is still being signed or confirmed, or the observer and the guardians have not caught up with each other. The row says which.
- **Mismatch**: The guardians, the observer's history or the Bitcoin chain disagree about the output; the row says how.

### Outpoint

`outpoint`

Names one Bitcoin output: the ID of the transaction that created it, then the output's number in that transaction, starting at 0.

### Federation wallet

`wallet` · step of the federation tour

Wallet v2 holds the federation's funds in a single UTXO: deposits merge into it and withdrawals peel from it.

The balance is what the guardians last reported. History is also reported by the guardians, and recent operations may still be pending on Bitcoin.

- **Operations on this page**: How many on-chain operations the current page of history lists.
- **Latest operation block**: The Bitcoin block height at which the newest operation was created.

### Balance history

`balanceHistory` · step of the federation tour

The wallet balance after each operation on this page, oldest on the left.

- **Deposit merged**: A deposit was added to the wallet's UTXO.
- **Withdrawal peeled**: A withdrawal was paid out of it.

### Recent on-chain operations

`operations` · step of the federation tour

The Bitcoin transactions that changed the wallet, newest first. Each shows the net change in the wallet balance, including the on-chain fee.

Select an operation for its transaction ID, fee and size.

### Client config

`config` · step of the federation tour

The configuration this federation gives its clients, as JSON: the guardians' endpoints and public keys, and each module with its settings.

A wallet downloads it when joining. The other tabs are read from it and from the observer's polls.

## Federation pages: guardians

### Guardian

`guardian`

Guardian ID and name from the federation config. The Manifold Guardian appears when Observer verifies the assignment.

### Status

`status`

Whether the guardian answers the observer's status requests.

The observer normally asks every guardian for its status once a minute. When no guardian of a federation has answered for a day it asks every 10 minutes, and after a week every 30.

- **Online**: Answered the observer within the last 5 minutes.
- **Offline**: Polled recently, but has not answered for more than 5 minutes.
- **Unknown**: The observer has no recent poll of this guardian.

### 7d

`uptime7d`

Share of the observed time in the last 7 days in which the guardian answered the observer. The dot is green from 98%, amber from 90% and red below.

This is an estimate: each status poll counts for the time until the next one was due.

### 30d

`uptime30d`

Share of the observed time in the last 30 days in which the guardian answered the observer. The dot is green from 98%, amber from 90% and red below.

This is an estimate: each status poll counts for the time until the next one was due.

### Latency

`latency`

Response time of the latest status request, measured by the observer.

### Version

`version`

The Fedimint version the guardian reports running.

### Last seen

`lastSeen`

When the guardian last answered the observer. A time marked ≈ comes from hourly history and is accurate to the hour.

### Session

`session`

Latest consensus session the guardian reports; the badge shows how far it trails the furthest guardian.

Guardians agree on transactions in numbered sessions, so a guardian that trails has not caught up with the federation.

### Manifold

`manifold`

"Binding verified" means a signed assignment names the Manifold Guardian identity that runs this guardian, and the observer verified it. "Not bound" means there is no verified assignment.

### Issues

`issues`

Open warnings about this guardian: not answering, trailing in sessions or Bitcoin block height, or an announced shutdown. Select the guardian to read them.

### Reading a guardian

`table` · step of the federation tour

Guardians run the federation together, and it keeps working while enough of them agree. Each guardian lost leaves less margin, and one too many stops the federation.

Offline means the guardian is not answering the observer. That alone does not show that the guardian, or the federation, is down.

- **Status**: Whether the guardian answers the observer's status requests.
- **7d and 30d**: Estimated share of the observed time in the last 7 and 30 days in which the guardian answered the observer.
- **Latency**: Response time of the latest status request, measured by the observer.
- **Version**: The Fedimint version the guardian reports running.
- **Last seen**: When the guardian last answered the observer. A time marked ≈ comes from hourly history and is accurate to the hour.
- **Session**: Latest consensus session the guardian reports; the badge shows how far it trails the furthest guardian.
- **Manifold**: "Binding verified" means a signed assignment names the Manifold Guardian identity that runs this guardian, and the observer verified it. "Not bound" means there is no verified assignment.
- **Issues**: Open warnings about this guardian: not answering, trailing in sessions or Bitcoin block height, or an announced shutdown. Select the guardian to read them.

Link: [How federations work](https://fedimint.org/guardians/how-federations-work)

### Peer connectivity

`connectivity` · step of the federation tour

Each row is one answering guardian's own report of its connections to the others. The observer cannot see the P2P network itself.

A guardian can answer the observer and still be cut off from its peers, which this table shows.

- **Connected**: The reporter has a P2P connection to the peer.
- **Disconnected**: The reporter has no connection to the peer.
- **Flagged**: The reporter says the peer is not contributing to consensus.
- **No report**: The reporter did not say.

### Manifold Guardian assignments

`assignments` · step of the federation tour

Which Manifold Guardian identity runs each guardian, from signed assignments the federation publishes in its consensus metadata.

The observer checks each signature against the federation's config. Trust credentials of the identities are checked separately.

- **Guardian ID**: The guardian the assignment is for.
- **Manifold Guardian**: The name of the identity, derived from its key. Select it for the identity's profile.
- **Key**: The identity's public key. Two keys can share a name, so compare keys.
- **Signed**: When the assignment was signed.

### Manifold Guardian changes

`changes`

Every time the observer saw a guardian's verified assignment change from one Manifold Guardian identity to another, newest first.

### Identity

`identity`

Who this guardian is, from the federation config and its Manifold Guardian assignment.

- **Guardian ID**: Its number among the federation's guardians, starting at 0.
- **API endpoint**: The address clients and the observer reach it at.
- **Guardian key**: The public key it signs consensus messages with.
- **Manifold Guardian**: The identity a verified assignment names as running it.

### Block height

`blockHeight`

The latest Bitcoin block the guardian's node reports. With wallet v2 it is estimated from the block count the guardians agree on. "Behind" means it is more than 6 blocks behind the observer's own view of the chain.

### Health timeline

`timeline`

Share of the observed time in which this guardian answered the observer, in each 4-hour block of the last 7 days, oldest on the left, with its mean response time over 30 days.

This is an estimate: each status poll counts for the time until the next one was due.

## Lightning gateways (v1)

### Lightning gateways

`gateways` · step of the gateways tour

A gateway connects the federation to the Lightning Network: it swaps the federation's ecash for Lightning payments in both directions. These are the gateways registered with the federation's Lightning module.

The observer reads the registry regularly; a gateway's status follows how long ago it was last seen there.

- **Online**: Seen within the last 15 minutes.
- **Degraded**: Last seen 15 to 30 minutes ago.
- **Offline**: Not seen for more than 30 minutes.
- **Unknown**: Never seen by the observer.
- **Retired**: Not seen for more than 7 days; kept under the Retired filter.
- **Vetted**: Marked as vetted by the federation in its registry.

Link: [How federations work](https://fedimint.org/guardians/how-federations-work)

### Uptime and observed

`uptime` · step of the gateways tour

Uptime is the share of the observed time in which the gateways were seen in the registry, averaged over the gateways with at least one poll in the selected window.

Observed is the share of the window the observer has polls for, averaged over all gateways, including those without a poll. The rest is unknown and is left out of uptime.

Retired gateways are in neither figure.

### Gateway availability trend

`trend` · step of the gateways tour

Each point combines the gateway polls recorded on that day: the share in which the polled gateways were seen. Days are in UTC.

Polls made more than 7 days after a gateway was last seen are left out, so a retired gateway stops lowering the trend.

### Gateway

`gateway`

The name the gateway's Lightning node advertises, its gateway ID and its Lightning node public key. Two gateways can share a name; the keys tell them apart.

### Availability

`availability` · step of the gateways tour

The gateway's status now and when it was last seen, then its uptime over the selected window with the share of the window the observer has polls for.

The strip splits the window into 30 parts, oldest on the left.

Uptime and the observed share count recorded polls only. "On", "Off" and "Unknown" are estimated durations: while a gateway is offline, the time since it was last seen counts as "Off" even where no poll was recorded.

- **Online**: Seen in every poll of that part.
- **Degraded**: Seen in some polls.
- **Offline**: Seen in none.
- **Unknown**: No polls recorded.

### Activity

`activity` · step of the gateways tour

Lightning contracts the federation recorded for this gateway in the window: funds are payments started, settles are payments completed and cancels are payments given up, with the value they moved.

The score ranks gateways by use: funds + 3 × settles − 1.5 × cancels, plus a small bonus for volume.

### Trust

`trust`

Vetted gateways are marked by the federation itself in its registry. "Not vetted" is the default and says nothing bad about a gateway.

### Reading a gateway

`directory`

One row per gateway registered with the federation. Select one for its keys, endpoint, history and raw announcement.

- **Gateway**: The name the gateway's Lightning node advertises, its gateway ID and its Lightning node public key. Two gateways can share a name; the keys tell them apart.
- **Availability**: The gateway's status now and when it was last seen, then its uptime over the selected window with the share of the window the observer has polls for.
- **Activity**: Lightning contracts the federation recorded for this gateway in the window: funds are payments started, settles are payments completed and cancels are payments given up, with the value they moved.
- **Trust**: Vetted gateways are marked by the federation itself in its registry. "Not vetted" is the default and says nothing bad about a gateway.

### Identity

`identity`

Who the gateway is, as it registered itself with the federation.

- **Gateway ID**: The public key that identifies the gateway.
- **Lightning node**: The public key of the Lightning node behind it.
- **API endpoint**: The address wallets reach the gateway at.
- **Vetted**: Vetted gateways are marked by the federation itself in its registry. "Not vetted" is the default and says nothing bad about a gateway.

### Raw announcement

`rawAnnouncement`

The gateway's registration exactly as the federation published it, for checking the figures above against the source.

## Lightning gateways (v2)

### Registered gateways

`registered`

Gateways currently registered with this federation's Lightning v2 module. Gateways that left the registry are under the Removed filter.

### Online now

`onlineNow` · step of the gateways v2 tour

Gateways that answered the observer's latest check and said they support this federation.

- **Online**: Answered a routing-info check and supports this federation.
- **Degraded**: Answered, but did not confirm support for this federation.
- **Offline**: Did not answer the latest check.
- **Unknown**: Not checked in the last 15 minutes, or the observer could not run the check.

### Probe success

`probeSuccess` · step of the gateways v2 tour

Share of the observer's checks of these gateways that succeeded in the selected window.

A check asks the gateway for its routing information for this federation. It succeeds only when the gateway answers and confirms that it supports the federation.

Time without a check is left out; it does not count as a failure.

### Median response

`medianResponse`

The middle value of the response times of the gateways that are Online now, each from its latest check and measured from the observer. Gateways in any other state are left out.

### Gateway availability trend

`trend` · step of the gateways v2 tour

Share of checks that succeeded in each period, across every gateway of this Lightning module. Times are in UTC.

A check asks the gateway for its routing information for this federation. It succeeds only when the gateway answers and confirms that it supports the federation.

A gap means the observer made no check in that period, which is not a failure.

### Registry

`registry`

The list of gateways is read from the guardians. This line says how many of them answered the observer's latest read and when.

While only some guardians answer, earlier registrations are kept, so a gateway is not dropped because one guardian was unreachable.

### Routing fees

`fees` · step of the gateways v2 tour

What the gateway charges per payment: a fixed amount in sats plus a share of the amount in parts per million (ppm). 5,000 ppm is 0.5%.

### Contract activity

`contracts` · step of the gateways v2 tour

Lightning contracts the federation recorded for this gateway in the window. Incoming contracts receive a payment into the federation; outgoing ones pay out and end claimed (paid), refunded or cancelled.

Counts show federation activity, not routing capacity. Activity is matched by the module key the gateway reports about itself, which the observer cannot verify. A key that another registered gateway also reports is credited to neither.

### Availability

`availability` · step of the gateways v2 tour

The gateway's status and response time in the latest check, then the share of checks that succeeded in the window. The strip shows the window oldest to newest: green when every check in a part succeeded, amber when some did, red when none did and grey when no check was made.

A check asks the gateway for its routing information for this federation. It succeeds only when the gateway answers and confirms that it supports the federation.

### Reading a gateway

`directory`

One row per gateway. Select one for its keys, fees and activity.

- **Availability**: The gateway's status and response time in the latest check, then the share of checks that succeeded in the window. The strip shows the window oldest to newest: green when every check in a part succeeded, amber when some did, red when none did and grey when no check was made.
- **Routing fees**: What the gateway charges per payment: a fixed amount in sats plus a share of the amount in parts per million (ppm). 5,000 ppm is 0.5%.
- **Contract activity**: Lightning contracts the federation recorded for this gateway in the window. Incoming contracts receive a payment into the federation; outgoing ones pay out and end claimed (paid), refunded or cancelled.

### Identity

`identity`

Who the gateway is, from the federation's registry and the gateway's own answers.

- **API endpoint**: The address wallets reach the gateway at; it is also how the registry names it.
- **Lightning node**: The public key of the Lightning node behind it.
- **Federation module key**: The key the gateway says its contracts in this federation are made with. It is used to match activity to the gateway; the observer cannot verify it.
- **Reported by guardians**: The guardians whose registry lists the gateway.
