# Portfolio build order

Complete each collection before starting the next. A position is complete once its distinct experience is built, passes the required studio and route checks, and is verified on the published site. Use `node scripts/audit-portfolio.mjs` to check the position inventory and linked site counts.

1. Systems & Engineering
2. Arcade & Challenges
3. DIY & Making
4. AI & Digital Trust
5. Science & Nature
6. Creative Studio
7. Web & Digital Worlds
8. Money & Markets
9. Faith & Biblical Learning
10. Civic Life & Society

## Systems & Engineering

The baseline has 10 linked sites across 1,000 positions. Work through C01 to C10 in order.

### C01 Internet & Protocols

C01-001 is Adigun Protocol Explorer. Keep its route and scenarios intact. The remaining positions need distinct outcomes. The proposed topic families below allocate all 100 positions before concepts are written and reviewed.

| Positions | Topic family |
| --- | --- |
| 001–010 | Browser requests and navigation |
| 011–020 | Names, records, and caching |
| 021–030 | Addressing and local networks |
| 031–040 | Routing and packet delivery |
| 041–050 | Transport and reliability |
| 051–060 | Web responses and caching |
| 061–070 | Secure connections and identity |
| 071–080 | Email and message delivery |
| 081–090 | Streaming and live updates |
| 091–100 | Offline behavior and recovery |

C01-002 is Redirect Route Planner. The visitor connects old and new addresses on an illustrated map, then routes a fictional browser request to its new destination. The exercise measures the result of the visitor's routing choices. The existing Protocol Explorer redirect lesson remains a walkthrough.

The remaining browser-request positions use these proposed actions for editorial review.

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-003 | Request Envelope Bench | Match a method and request target to a fictional visitor's intent. The server reads the envelope and shows whether data was read or changed. |
| C01-004 | URL Assembly Desk | Build an address from labeled scheme, host, path, query, and fragment parts. The request and the browser each highlight the parts they use. |
| C01-005 | Relative Link Compass | Resolve relative links from three fictional document locations. Trace the resulting path through a directory tree. |
| C01-006 | Back and Forward Tracks | Walk a browser's history and predict which entries remain after navigating away from an older entry. |
| C01-007 | Resource Waterfall | Choose discovery and loading order for page resources. Compare when the fictional page first becomes usable. |
| C01-008 | Bookmark Trail | Select the stable address for each fictional page by identifying filter, fragment, and session-only parts. Reopen the saved address to verify the result. |
| C01-009 | Address Encoding Desk | Encode characters in fictional URL paths and query values. View the decoded text that reaches the app. |
| C01-010 | Request Scope Board | Sort fictional resource requests by origin using scheme, host, and port. The browser labels same-origin and cross-origin requests. |

### Names, records, and caching

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-011 | DNS Record Sorter | Classify IPv4, IPv6, mail, and text answers by the record type that carries them. |
| C01-012 | Negative Cache Clock | Query just as a simulated negative answer expires and observe when a newly published name becomes visible. |
| C01-013 | Mail Preference Queue | Set MX preferences to satisfy primary and backup delivery requirements, then simulate a host outage. |
| C01-014 | Delegation Boundary Map | Route simulated lookups to the correct child zone by placing a delegation marker at the boundary. |
| C01-015 | Zone Revision Ledger | Compare published and secondary zone revisions and choose which secondary needs the new copy. |
| C01-016 | TXT Joinery | Build one text record out of pieces and inspect the strings returned to the app. |
| C01-017 | Wildcard Orchard | Predict whether a query uses an explicit name, a wildcard answer, or no matching name. |
| C01-018 | Resolver Refresh Budget | Set lifetimes for stable and changing records, then count fresh lookups over a simulated day. |
| C01-019 | Two Resolver Timelines | Compare two independent caches that first saw the same record at different times. |
| C01-020 | DNS Views Desk | Assign fictional lab and visitor clients to their intended DNS views and confirm they see different answers. |


### Addressing and local networks

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-021 | Subnet Picnic | Select IPv4 addresses in the requested CIDR block and check both endpoints. |
| C01-022 | Address Block Fit | Lay out subnet blocks sized for three groups while leaving the requested space free. |
| C01-023 | Neighbor Table Trace | Advance a fictional LAN exchange and track which local address mappings are learned. |
| C01-024 | IPv6 Shorthand Press | Compress an IPv6 address and re-expand the answer to verify it. |
| C01-025 | Neighbor Discovery Beacon | Choose which IPv6 multicast destination receives a simulated neighbor solicitation. |
| C01-026 | Lease Pool Planner | Allocate temporary addresses to arriving devices and reclaim expired leases within a limited pool. |
| C01-027 | Address Collision Clinic | Move the fewest devices to resolve conflicts in a fictional static assignment table. |
| C01-028 | Switch Segment Studio | Place devices in logical segments and check which simulated broadcasts they receive. |
| C01-029 | Loopback Workshop | Choose a destination for local-only tests and verify which interfaces see the packets. |
| C01-030 | Link-Local Interface Map | Select the interface for a scoped link-local address shared by two independent links. |


### Routing and packet delivery

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-031 | Prefix Route Bench | Select the longest matching route for four destinations and verify the outgoing link. |
| C01-032 | Hop Limit Trail | Set the minimum IPv6 hop limit, then step the packet from source through routers to destination. |
| C01-033 | Weighted Path Workshop | Trace a path across weighted links and compare the total cost with the cheapest route. |
| C01-034 | Detour Control Room | Restore delivery after a simulated link goes down using the fewest forwarding changes. |
| C01-035 | Loop Stop Board | Locate the first repeated router in a trace and repair the forwarding choice. |
| C01-036 | Return Path Sketch | Choose outbound and return paths in a fictional asymmetric topology and watch the round trip. |
| C01-037 | Packet Size Gauge | Adjust a fictional payload to fit the tightest link on the route and inspect the resulting packet size. |
| C01-038 | Route Summary Press | Merge contiguous networks only when the summary covers exactly the advertised addresses. |
| C01-039 | Flow Lane Balancer | Compare how equal-cost lanes carry several stable simulated flows and maintain a flow’s lane across packets. |
| C01-040 | Source Route Policy Desk | Match packets against fictional source rules before choosing a destination route in the selected table. |


### Transport and reliability

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-041 | Sequence Post Office | Reconstruct a byte stream from reordered segments while skipping duplicate copies. |
| C01-042 | Acknowledgment Window | Choose the first missing byte from a set of received ranges and verify the cumulative acknowledgment. |
| C01-043 | Retry Timer Bench | Schedule a simulated resend after a timeout and compare delivery with and without an early acknowledgment. |
| C01-044 | Duplicate Receipt Desk | Filter repeat delivery IDs before handing unique messages to a fictional application. |
| C01-045 | Receive Credit Dock | Size a simulated send burst to the buffer credit advertised by the receiver. |
| C01-046 | Congestion Pacing Track | Space sends across ticks to keep a simulated bottleneck queue within capacity. |
| C01-047 | Connection Greeting | Sequence open and acknowledgment events between fictional endpoints. |
| C01-048 | Half-Close Relay | Close one send direction and finish the reply over the other direction. |
| C01-049 | Snapshot Expiry Shelf | Drop stale position updates and display the latest complete datagram before its deadline. |
| C01-050 | Independent Stream Mixer | Deliver available data from one stream while another simulated stream still has a gap. |


### Web responses and caching

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-051 | Freshness Clock | Compare a cached response’s age with its freshness lifetime and choose reuse or revalidation. |
| C01-052 | ETag Revalidation Desk | Return the correct conditional GET response and update the cached representation if needed. |
| C01-053 | Variant Match Rack | Match a request to the stored response with the right Vary dimensions. |
| C01-054 | Cache Directive Workshop | Choose response directives for a public asset, an account page, and a response that needs revalidation. |
| C01-055 | Shared Cache Border | Decide which fictional responses a shared cache can store and compare them with a browser cache. |
| C01-056 | Byte Range Splicer | Select exact byte ranges and assemble a requested media excerpt from partial responses. |
| C01-057 | Retry-After Switchboard | Pick when to retry simulated service requests using the server’s Retry-After and display the next permitted tick. |
| C01-058 | Cache Eviction Shelf | Make room for new content while maximizing expected hits in a capacity-limited cache. |
| C01-059 | Stale Response Relay | Match failures and response ages to the applicable stale reuse window. |
| C01-060 | Asset Version Trail | Choose versioned resource URLs to update a page without replacing an older bookmarked build. |


### Secure connections and identity

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-061 | Certificate Name Desk | Match a synthetic hostname to an exact certificate name or one-label wildcard. |
| C01-062 | Trust Chain Assembly | Assemble the fictional issuer path from an endpoint to a trusted root. |
| C01-063 | Certificate Calendar | Check whether a snapshot of a fictional certificate is valid at the simulated time. |
| C01-064 | Trust Store Switchboard | Compare the same synthetic chain against separate fictional trust stores. |
| C01-065 | Protocol Offer Rack | Pick a mutually supported application protocol from two simulated offers. |
| C01-066 | Identity Role Sorter | Match client and server identities to their intended roles in a fictional mutual-authentication exercise. |
| C01-067 | Signed Parcel Check | Compare printed toy verification stamps and identify the parcel whose content is intact. |
| C01-068 | Renewal Window Planner | Schedule certificate renewal before expiry while respecting service windows. |
| C01-069 | Certificate Scope Gallery | Compare which fictional service identities are covered by a certificate with several names. |
| C01-070 | Secure Session Receipt | Read an offline connection summary and identify the evidence supporting the displayed identity. |


### Email and message delivery

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-071 | Mail Envelope Table | Read a fictional mail log and route the message to its envelope recipient. |
| C01-072 | Delivery Status Desk | Classify SMTP replies and decide which deliveries to accept, retry, or close. |
| C01-073 | Mail Queue Clock | Schedule queued mail retries around temporary failures and a delivery deadline. |
| C01-074 | Delivery Trace Board | Sort simulated trace hops into the order a message actually traveled. |
| C01-075 | Mailbox Sync Desk | Reconcile read and unread states across two devices using a fictional shared mailbox. |
| C01-076 | Message Parts Studio | Arrange encoded attachments and text as parts of an offline message preview. |
| C01-077 | Conversation Thread Loom | Rebuild message threading from fictional reply references. |
| C01-078 | Receipt Notice Rack | Match delivered, delayed, and failed notices to their fictional envelope recipients. |
| C01-079 | Subscription Lane Planner | Route fictional topic events only to opted-in subscriptions. |
| C01-080 | Inbox Delivery Ledger | Compare accepted deliveries with an offline inbox ledger and resolve duplicates or missing entries. |


### Streaming and live updates

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-081 | Playback Buffer Dock | Select the earliest smooth start based on a fictional segment arrival timeline. |
| C01-082 | Bitrate Ladder Bench | Pick the highest-quality segment that fits the measured download budget. |
| C01-083 | Playlist Live Edge | Choose the position that maintains a target delay behind the newest complete segment. |
| C01-084 | Event Cursor Relay | Resume a fictional event feed after the last applied ID and verify which events replay. |
| C01-085 | Live Sequence Inspector | Detect missing update numbers and choose the exact gap to request. |
| C01-086 | Update Coalescing Desk | Merge several pending updates into one latest state per item before rendering. |
| C01-087 | Subscriber Pace Valve | Adjust publishing speed to keep a limited notification queue from dropping events. |
| C01-088 | Clock Skew Mixer | Align two source timestamps with offsets and inspect their order on a common clock. |
| C01-089 | Replay Window Rack | Match delayed subscribers with either retained events or a full snapshot. |
| C01-090 | Caption Cue Track | Place caption cues on a clip timeline and check which cue is active at each sample. |


### Offline behavior and recovery

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C01-091 | Offline Route Finder | Choose the network, an exact stored route, or the offline fallback from a simulated cache inventory. |
| C01-092 | Offline Draft Queue | Drain queued drafts in saved order after reconnect and keep temporary failures at the head. |
| C01-093 | Reconnect Conflict Desk | Resolve two fictional edits to one field without losing independent changes from either device. |
| C01-094 | Download Resume Marker | Request the next byte only when the resumed representation still matches the partial copy. |
| C01-095 | Offline Pack Selector | Choose resources that make a task fully usable offline within a storage limit. |
| C01-096 | Connection Backoff Track | Schedule recovery attempts with an increasing delay and stop when the connection returns. |
| C01-097 | Outbox Receipt Recovery | Reconcile acknowledged draft IDs after a simulated interruption and resend only unconfirmed items. |
| C01-098 | Saved State Checkpoint | Restore the newest complete local checkpoint and replay durable changes after it. |
| C01-099 | Deferred Action Review | Review queued actions at reconnect and discard ones whose required context has expired. |
| C01-100 | Recovery Readiness Lab | Complete a simulated offline-to-online handoff by restoring the view, checking freshness, and draining the remaining actions. |


## Verified releases

- C01-001 Adigun Protocol Explorer passed live lesson launch, keyboard and touch steps, restart, and viewport checks at 1366 × 768, 390 × 844 and 320 × 360.

- C01-002 Redirect Route Planner passed every map, Help focus return, reset, replay, and both exit routes on the live release `387cb51`. Checks covered laptop, phone, and 320 × 360. [PR #186](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/186)

- C01-003 Request Envelope Bench passed all four simulated requests, failure feedback, reset, replay, HUD, and both exit routes at all three sizes on live release `811cf3f`. [PR #187](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/187)

- C01-004 through C01-006 passed live Chrome at all three sizes. The deployed studios and preview matched `a451fa5`. Verified address assembly, relative paths, history branching, reset, replay, and both entry and exit paths. [PR #188](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/188)

- C01-007 through C01-010 passed live Chrome at all three sizes. The deployed preview and four studios matched `719eb32`. Verified outcomes, HUD and focus, reset, replay, and both route exits. [PR #189](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/189)

- C01-011 through C01-018 passed live gameplay and navigation. The deployed preview and eight studios matched `ef6a0f6`. [PR #190](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/190)

- C01-019 and C01-020 passed live scenarios, HUD, Help focus, reset, replay, and navigation. The deployed preview and both studios matched `675893a`. [PR #191](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/191)

- C01-021 through C01-030 passed live verification. The deployed preview and ten studios matched `312d4bf`. [PR #192](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/192)

- C01-031 through C01-040 passed live verification. The deployed preview and ten studios matched `db1b46b`. [PR #193](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/193)

- C01-041 through C01-050 passed live gameplay and navigation checks at all three sizes on release `787baeb`. [PR #194](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/194)

- C01-051 through C01-060 passed live browser checks at all three sizes. The deployed catalog and ten studios matched `186b9a1`. [PR #195](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/195)

- C01-061 through C01-070 passed live browser checks at all three sizes. The deployed catalog and ten studios matched `179a24c`. [PR #196](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/196)

- C01-071 through C01-080 passed live browser checks at all three sizes. The deployed catalog and ten studios matched `3d012b6`. [PR #197](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/197)

- C01-081 through C01-090 passed live browser checks at all three sizes on release `710df90`. [PR #198](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/198)

- C01-091 through C01-100 passed live browser checks at all three sizes. The deployed catalog, shared studio assets, and all 100 Internet & Protocols route files matched `e9d26f4`. The merged inventory has zero unfilled slots in the category. [PR #199](https://github.com/HephzibahBehulahHQ/AdigunIoT/pull/199)

### C02 Signals & Wireless

C02-001 is Signal Path Finder. Preserve its existing route and verify its gameplay and exits. The remaining slots use simulated measurements and distinct tasks.

| Positions | Topic family |
| --- | --- |
| 001–010 | Signal strength, distance, and obstructions |
| 011–020 | Waves, phase, and timing |
| 021–030 | Noise, filtering, and measurement |
| 031–040 | Modulation and symbol encoding |
| 041–050 | Antenna orientation and coverage |
| 051–060 | Channel selection and coexistence |
| 061–070 | Wi-Fi association and roaming |
| 071–080 | Bluetooth discovery, pairing, and transfer |
| 081–090 | Low-power links and telemetry |
| 091–100 | Link testing and troubleshooting |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-002 | Signal Strength Bench | Compare readings on one receiver and select the strongest usable signal. |
| C02-003 | Distance Loss Track | Move a simulated receiver and find the farthest point that meets a receive threshold. |
| C02-004 | Wall Loss Mapper | Use a floor plan to compare paths crossing different materials. |
| C02-005 | Link Margin Meter | Predict which fictional links retain enough margin after a drop in received power. |
| C02-006 | Receiver Threshold Desk | Match receivers to signals based on their sensitivity and required margin. |
| C02-007 | Coverage Survey Grid | Sample locations and identify gaps in a simulated indoor coverage map. |
| C02-008 | Relay Placement Board | Position a relay so both legs of a link clear their receive thresholds. |
| C02-009 | Fade Recovery Track | Pick a link that remains usable through a series of short fades. |
| C02-010 | Coverage Handoff Lab | Choose a continuous walking route across two coverage areas and verify each handoff. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-011 | Wave Period Scope | Count ticks between matching peaks to measure an unknown period. |
| C02-012 | Phase Alignment Desk | Shift a repeating cycle and align its peaks with a reference. |
| C02-013 | Wave Interference Mixer | Adjust a second wave to reach a target combined amplitude. |
| C02-014 | Pulse Timing Gate | Open the receive gate at the pulse arrival tick. |
| C02-015 | Echo Distance Scope | Convert a simulated pulse round trip to reflector distance. |
| C02-016 | Cycle Rate Divider | Select a divider to convert an input cycle rate to the required output. |
| C02-017 | Pulse Width Bench | Set the high portion of a pulse train to match a target duty cycle. |
| C02-018 | Sampling Rate Scope | Find the lowest available sample rate above the aliasing boundary. |
| C02-019 | Rising Edge Timeline | Mark each low-to-high transition in a sampled waveform. |
| C02-020 | Clock Window Lab | Choose a read tick that tolerates a one-tick error in either direction. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-021 | Signal-to-Noise Match | Compare signal and noise measurements to find the clearest channel. |
| C02-022 | Impulse Noise Filter | Compare raw, mean, and median outputs with a known target after an impulse. |
| C02-023 | Moving Average Window | Adjust a trailing window and compare smoothed readings with the target. |
| C02-024 | Passband Tuner | Choose a filter that isolates one tone in a simulated spectrum. |
| C02-025 | Notch Filter Desk | Remove an interfering tone while retaining the rest of the spectrum. |
| C02-026 | Gain and Clipping Desk | Choose the largest available gain that preserves the waveform peak. |
| C02-027 | Quantization Staircase | Map input samples to the nearest discrete level and inspect error. |
| C02-028 | Detection Threshold Bench | Tune a detector and compare counts of false alarms and missed signals. |
| C02-029 | Repeatability Meter | Compare repeated measurements for both mean error and spread. |
| C02-030 | Noise Recovery Lab | Combine filtering and threshold choices to recover a wanted signal. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-031 | Amplitude Keying Bench | Set low and high carrier amplitudes to encode a target bit frame. |
| C02-032 | Frequency Keying Receiver | Decode a four-symbol frame from its two carrier frequencies. |
| C02-033 | Differential Phase Encoder | Encode a frame with changes between successive carrier phases. |
| C02-034 | Constellation Decoder | Locate a received point in the I/Q plane and decode its bit pair. |
| C02-035 | Gray Code Loop | Arrange bit pairs in a loop where adjacent symbols differ by one bit. |
| C02-036 | Symbol Rate Planner | Select the simplest modulation mode that carries a target bit rate within a symbol-rate limit. |
| C02-037 | Manchester Transition Bench | Set the two halves of each bit to encode a frame with mid-bit transitions. |
| C02-038 | Parity Repair Bench | Locate and repair one flipped bit using three overlapping parity checks. |
| C02-039 | Symbol Clock Recovery | Select a common sampling offset to recover a known frame. |
| C02-040 | Adaptive Modulation Lab | Match a link mode to simultaneous capacity and signal quality requirements. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-041 | Antenna Heading Desk | Point a directional antenna at a receiver and observe modeled alignment loss. |
| C02-042 | Polarization Match | Rotate the receiving antenna to maximize coupled power. |
| C02-043 | Beamwidth Selector | Pick the narrowest directional beam that covers two receivers. |
| C02-044 | Antenna Null Finder | Rotate a receive pattern to keep a beacon at full gain while rejecting a noise source. |
| C02-045 | Sector Coverage Planner | Aim a fixed beam to cover both receivers, including bearings that straddle north. |
| C02-046 | Feedline Loss Planner | Select a cable that minimizes total attenuation within the budget. |
| C02-047 | Roof Clearance Planner | Choose the minimum mast height that clears a midpoint obstacle. |
| C02-048 | Antenna Diversity Desk | Select the strongest receive branch at each measurement tick. |
| C02-049 | Downtilt Footprint Desk | Adjust the downtilt until the beam center lands in the target patch. |
| C02-050 | Antenna Coverage Lab | Configure heading and beamwidth for two receivers and a quiet zone. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-051 | Channel Airtime Survey | Compare channel occupancy and signal limits to find the least busy usable channel. |
| C02-052 | Channel Overlap Desk | Pick a frequency band with zero shared width against occupied bands. |
| C02-053 | Airtime Window Scheduler | Reserve the earliest block of free airtime that meets a deadline. |
| C02-054 | Channel Bonding Desk | Select the widest clear aligned block that contains a primary channel. |
| C02-055 | Radio Airtime Split | Share four transmission ticks while respecting both radios’ deadlines. |
| C02-056 | Guard Band Planner | Choose a channel center that preserves clearance on both edges. |
| C02-057 | Fair Airtime Meter | Balance delivered packets between devices with different rates. |
| C02-058 | Channel Switch Planner | Compare remaining transmission time with the cost of switching channels. |
| C02-059 | Burst Budget Desk | Account for setup overhead when selecting a transmission plan. |
| C02-060 | Coexistence Planning Lab | Reserve the earliest clear combination of channel and transmission window. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-061 | Wi-Fi Beacon Match | Match a beacon to a saved profile and verify its received power. |
| C02-062 | Wi-Fi Association Track | Advance a simulated client from its current connection state to network access. |
| C02-063 | Roaming Margin Desk | Decide whether a candidate access point improves the signal enough to justify roaming. |
| C02-064 | Roaming Stability Track | Find the first time a candidate signal sustains the roaming margin. |
| C02-065 | Neighbor Scan Planner | Scan all advertised neighbor channels within the radio dwell budget. |
| C02-066 | Access Point Capacity Desk | Estimate usable throughput from the link rate and free airtime. |
| C02-067 | Connection Stage Inspector | Identify the earliest failed stage from a simulated connection log. |
| C02-068 | Handoff Preparation Desk | Choose a scan or fresh cached neighbor before the connection window closes. |
| C02-069 | Roaming Packet Buffer | Reserve just enough queue capacity to hold arrivals during a handoff. |
| C02-070 | Wi-Fi Roaming Lab | Match signal gain, handoff timing, and packet buffering in one decision. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-071 | Bluetooth Discovery Desk | Find a connectable device that advertises the requested service. |
| C02-072 | Pairing Decision Bench | Confirm, reject, or restart a simulated Bluetooth numeric comparison. |
| C02-073 | Bluetooth Transfer Mode Desk | Match a read, notification, or indication to a delivery requirement. |
| C02-074 | Bluetooth Payload Budget | Account for message overhead when sizing a simulated transfer. |
| C02-075 | Connection Interval Planner | Reduce connection events while respecting a packet wait limit. |
| C02-076 | Bluetooth Scan Window | Select the shortest listening window that catches every candidate arrival. |
| C02-077 | Bluetooth Fragment Recovery | Resume a simulated transfer by selecting only missing fragments. |
| C02-078 | Bluetooth Indication Pacer | Wait for confirmation and fresh data before scheduling the next indication. |
| C02-079 | Bluetooth Event Batcher | Size the smallest packet batch that clears a queue in the allotted connection events. |
| C02-080 | Bluetooth Transfer Lab | Choose confirmation behavior and size a complete simulated transfer. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-081 | Telemetry Duty Cycle Desk | Maximize reports under a radio active-time budget. |
| C02-082 | Telemetry Wake Batcher | Group fresh readings into the fewest radio wake windows. |
| C02-083 | Telemetry Freshness Desk | Choose the oldest pending reading that meets its age limit at arrival. |
| C02-084 | Telemetry Change Reporter | Select reports that cross a threshold relative to the last sent reading. |
| C02-085 | Telemetry Buffer Sizer | Size the sample queue from arrivals and transmissions at each tick. |
| C02-086 | Telemetry Retry Budget | Choose the minimum attempt limit that meets delivery and battery targets. |
| C02-087 | Telemetry Duplicate Filter | Keep each sensor and frame ID pair once in a stream of repeated arrivals. |
| C02-088 | Telemetry Report Interval | Choose a reporting interval that respects freshness and battery limits. |
| C02-089 | Telemetry Outage Recovery | Dispatch the oldest unexpired samples within the recovered link capacity. |
| C02-090 | Telemetry Planning Lab | Combine sample spacing and packet batching to meet data and battery limits. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C02-091 | Packet Delivery Bench | Compare distinct packet delivery ratios across measured links. |
| C02-092 | Latency Median Desk | Sort probe measurements to find the middle round-trip time. |
| C02-093 | Delay Variation Trace | Find the biggest absolute change between consecutive one-way delay measurements. |
| C02-094 | Burst Loss Trace | Identify the longest consecutive run of missing packets. |
| C02-095 | Link Retest Desk | Compare baseline and retest latency at the same traffic load. |
| C02-096 | Goodput Load Bench | Find the highest usable payload rate within the round-trip delay limit. |
| C02-097 | Link Loss Isolation | Isolate the link stage with the most excess loss above its expected value. |
| C02-098 | Signal & Noise Diagnosis | Separate signal drops from noise-floor rises by comparing both measurements with baseline. |
| C02-099 | Directional Link Test | Compare independent uplink and downlink probe delivery against the same threshold. |
| C02-100 | Wireless Acceptance Lab | Qualify the fastest channel and profile combination within SNR and latency limits. |


All 100 Signals & Wireless positions are published. The live catalog, shared assets, and all 100 studio files matched commit `9578d51`. Browser checks passed at 1366 × 768, 390 × 844, and 320 × 360, including the original Signal Path Finder route and the standalone studios. [Pages deployment](https://github.com/HephzibahBehulahHQ/AdigunIoT/actions/runs/46246632196)

### C03 Computers & Operating Systems

| Positions | Topic family |
| --- | --- |
| 001–010 | Process scheduling |
| 011–020 | Memory and address translation |
| 021–030 | Files and storage |
| 031–040 | Boot and service management |
| 041–050 | Input, output, and interrupts |
| 051–060 | Threads and synchronization |
| 061–070 | Permissions and resource isolation |
| 071–080 | Shells and job control |
| 081–090 | Performance and diagnostics |
| 091–100 | Recovery and reliability |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C03-001 | Process Dispatch Desk | Dispatch ready processes in arrival order and watch the simulated CPU timeline. |
| C03-002 | Short Job Scheduler | Select the shortest ready job each time the CPU becomes free. |
| C03-003 | Round Robin Queue | Rotate runnable jobs after each time slice and remove jobs when they finish. |
| C03-004 | Priority Dispatch Desk | Dispatch the highest-priority ready process and apply the tie-break rule. |
| C03-005 | Preemption Timeline | Switch the running process when a higher-priority task arrives. |
| C03-006 | Waiting Time Meter | Use a dispatch trace to find how long a process spent in the ready queue. |
| C03-007 | CPU Utilization Trace | Identify the busy ticks and compute CPU utilization. |
| C03-008 | Priority Aging Desk | Apply waiting-time boosts and choose the next process to dispatch. |
| C03-009 | Time Slice Tuner | Select a time slice that satisfies response and context-switch limits. |
| C03-010 | Scheduling Policy Lab | Compare dispatch policies against response-time and completion goals. |


| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C03-011 | Virtual Address Split | Split a byte address into its virtual page number and page offset. |
| C03-012 | Page Table Lookup | Resolve a virtual page to its frame or identify a nonresident page. |
| C03-013 | Physical Address Builder | Combine a mapped physical frame with the original byte offset. |
| C03-014 | Translation Cache Desk | Resolve TLB hits, page-table lookups, and faults across an evolving cache. |
| C03-015 | Least Recently Used Desk | Choose the resident page whose most recent access was earliest. |
| C03-016 | Clock Replacement Desk | Advance a clock hand, clear reference bits, and replace the first unreferenced page. |
| C03-017 | Contiguous Allocation Desk | Find a contiguous free span or rule out an allocation in fragmented memory. |
| C03-018 | Page Write-Back Desk | Trace writes and storage syncs to decide whether eviction requires write-back. |
| C03-019 | Working Set Desk | Mark distinct pages referenced inside a recent access window. |
| C03-020 | Page Fault Budget Lab | Run access traces under least-recently-used replacement and find the smallest allocation within a fault budget. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C03-021 | File Block Map | Resolve a file byte position through its logical-to-disk block map. |
| C03-022 | File Allocation Chain | Follow next-block pointers to read a file stored across scattered disk blocks. |
| C03-023 | Directory Lookup Desk | Follow an absolute path to identify the correct file and inode. |
| C03-024 | Hard Link Lifetime Desk | Predict when an unlink frees data given the remaining names and open handles. |
| C03-025 | Symbolic Link Resolver | Resolve absolute and relative symbolic-link targets in a simulated filesystem. |
| C03-026 | Journal Replay Desk | Select durable transactions that still need replay after a simulated crash. |
| C03-027 | Free Space Bitmap | Reserve scattered free disk blocks and inspect the updated bitmap. |
| C03-028 | Disk Seek Scheduler | Serve the nearest pending disk request and track total head movement. |
| C03-029 | Snapshot Block Desk | Identify the first writes that allocate private blocks while a snapshot retains the original data. |
| C03-030 | Filesystem Recovery Lab | Replay the committed file map and reclaim allocations it no longer references. |

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C03-031 | Boot Sequence Desk | Advance firmware, kernel, and userspace stages in the correct order. |
| C03-032 | Service Dependency Desk | Start a set of services while respecting their dependency graph. |
| C03-033 | Service Restart Desk | Apply a restart-on-failure policy and respect its retry limit. |
| C03-034 | Service Startup Timing | Find the finish time of a service with parallel dependencies. |
| C03-035 | Service Watchdog Desk | Compare heartbeat age with the watchdog timeout to decide whether to restart a service. |
| C03-036 | Service Shutdown Desk | Stop running services before stopping the dependencies they still need. |
| C03-037 | Boot Log Triage | Isolate the first failure in a boot trace with warnings and skipped steps. |
| C03-038 | Boot Target Desk | Choose the smallest boot target supplying the services required by a mission. |
| C03-039 | Restart Backoff Desk | Schedule the earliest retry after consecutive failures using a capped exponential delay. |
| C03-040 | Boot Recovery Lab | Diagnose a boot failure, choose a recovery profile, and schedule the retry. |
| C03-041 | Input Polling Desk | Find the first scheduled processor poll that can read a buffered input. |
| C03-042 | Interrupt Queue Desk | Drain pending hardware interrupts by priority and break ties by arrival time. |
| C03-043 | Interrupt Mask Desk | Mask and unmask interrupt lines to admit only the required pending requests. |
| C03-044 | DMA Transfer Desk | Configure a source, destination, and byte count for a direct memory access transfer. |
| C03-045 | Input Buffer Desk | Trace the contents of a bounded input buffer through reads and overflow. |
| C03-046 | Output Batch Desk | Flush queued output in batches before the deadline while paying a setup cost per flush. |
| C03-047 | Device Register Desk | Match device reads and writes to memory-mapped register addresses. |
| C03-048 | Interrupt Latency Trace | Mark the request and handler start to measure interrupt latency. |
| C03-049 | Interrupt Coalescing Desk | Batch arrivals into fewer interrupts without exceeding the latency limit. |
| C03-050 | Device I/O Lab | Configure DMA, admit its completion interrupt, and route the sample to the requested output. |
| C03-051 | Thread Interleaving Desk | Schedule individual reads and writes to preserve increments or reproduce a lost update. |
| C03-052 | Mutex Lock Desk | Schedule two threads through a mutex and observe blocking and lock handoff. |
| C03-053 | Semaphore Permit Desk | Schedule three workers against a permit limit and observe FIFO handoff. |
| C03-054 | Deadlock Order Desk | Choose a common lock order to prevent two threads from waiting on each other. |
| C03-055 | Producer Consumer Desk | Schedule a producer and consumer through a bounded FIFO queue. |
| C03-056 | Barrier Sync Desk | Coordinate three workers through reusable barriers across multiple phases. |
| C03-057 | Thread Join Desk | Collect required worker results and observe a coordinator block on an unfinished thread. |
| C03-058 | Reader Writer Desk | Schedule shared reads and exclusive writes through a reader-writer lock. |
| C03-059 | Condition Wait Desk | Recheck a shared queue after each condition-variable wake-up. |
| C03-060 | Synchronization Pipeline Lab | Choose synchronization primitives for each stage of three worker pipelines. |
| C03-061 | File Permission Desk | Grant only the read, write, or execute rights a role needs. |
| C03-062 | Storage Quota Desk | Evaluate simulated writes against a user quota and shared disk capacity. |
| C03-063 | Owner Group Desk | Resolve file access using the owner, group, or other permission row. |
| C03-064 | Memory Budget Desk | Set per-workload limits that cover peak demand and fit a shared host budget. |
| C03-065 | Read-Only Mount Desk | Evaluate file operations against mount and file permissions. |
| C03-066 | CPU Quota Desk | Predict the CPU time each isolated group can use within its own quota. |
| C03-067 | Process Limit Desk | Fill the available process slots of an isolated group without exceeding its limit. |
| C03-068 | Mount Namespace Desk | Resolve identical paths against isolated workspace mount tables. |
| C03-069 | File Descriptor Desk | Free the minimum number of spare handles required to open a job’s files. |
| C03-070 | Workspace Policy Lab | Review workspace operations against file rights, mount policy, quotas, and descriptor limits. |
| C03-071 | Shell Pipeline Desk | Chain simulated shell commands to match a target output. |
| C03-072 | Stream Redirection Desk | Route normal output and errors to their requested destinations. |
| C03-073 | Exit Status Desk | Use conditional shell operators to run or skip a command based on exit status. |
| C03-074 | Shell Job Control Desk | Suspend and resume simulated jobs using foreground and background controls. |
| C03-075 | Environment Export Desk | Export exactly the variables the simulated child process needs. |
| C03-076 | Filename Glob Desk | Match filenames with shell wildcard patterns. |
| C03-077 | Shell Quoting Desk | Compare arguments passed by unquoted, double-quoted, and single-quoted variable references. |
| C03-078 | Command Lookup Desk | Resolve simulated commands using PATH order and executable permissions. |
| C03-079 | Background Wait Desk | Predict when a shell wait returns and which exit status it reports. |
| C03-080 | Shell Workflow Lab | Assemble workflows with pipelines, stream redirection, and conditional execution. |
| C03-081 | Bottleneck Trace Desk | Compare stage durations in a sequential request trace. |
| C03-082 | Throughput Window Desk | Compare jobs per second across unequal windows and identify ties. |
| C03-083 | Tail Latency Desk | Calculate nearest-rank p95 from grouped request durations. |
| C03-084 | Cache Hit Rate Desk | Compare cache hit rates against performance targets. |
| C03-085 | Profiler Sample Desk | Attribute sampled call stacks to self and inclusive CPU counts. |
| C03-086 | Memory Retention Desk | Interpret retained memory baselines after repeated cleanup cycles. |
| C03-087 | Benchmark Speedup Desk | Calculate whole-workload speedup when only one stage improves. |
| C03-088 | Error Budget Desk | Compare recorded and projected failures with a service error budget. |
| C03-089 | Queue Capacity Desk | Find the lowest service capacity that clears a bursty queue by the final tick. |
| C03-090 | Performance Diagnosis Lab | Diagnose request delay, queue growth, and memory retention from measured traces. |
| C03-091 | Restore Point Desk | Select the newest verified snapshot captured before an incident. |
| C03-092 | Replica Failover Desk | Promote the freshest eligible replica or hold failover. |
| C03-093 | Recovery Objective Desk | Identify recovery plans that meet downtime and data-loss objectives. |
| C03-094 | Safe Retry Desk | Recover a lost response without duplicating the operation’s effect. |
| C03-095 | Backup Chain Desk | Apply a full backup and its incremental chain in dependency order. |
| C03-096 | Write Quorum Desk | Form a majority of reachable replicas or hold the write. |
| C03-097 | Circuit Breaker Desk | Step through failures, cooldown, and recovery probes. |
| C03-098 | Checkpoint Recovery Desk | Minimize checkpoint writes while keeping replay within the recovery limit. |
| C03-099 | Canary Rollout Desk | Advance, hold, or roll back a rollout using sample count, errors, and p95 latency. |
| C03-100 | Service Recovery Lab | Combine restore point selection, safe retries, and staged rollout decisions. |

### C04 Electronics & Circuits

| Position | Concept | Visitor action and result |
| --- | --- | --- |
| C04-001 | Ohm’s Law Desk | Choose a resistor to reach a target current at a fixed supply voltage. |
| C04-002 | Series Resistor Desk | Select two series resistors to reach a target equivalent resistance. |
| C04-003 | Parallel Resistor Desk | Choose a branch resistor to reach a target parallel resistance. |
| C04-004 | Voltage Divider Desk | Set an unloaded divider’s output voltage by choosing its lower resistor. |
| C04-005 | Resistor Power Desk | Calculate resistor dissipation and select the smallest matching power rating. |
| C04-006 | Current Junction Desk | Balance incoming and outgoing branch currents at a junction. |
| C04-007 | Voltage Loop Desk | Balance signed voltage rises and drops around a closed loop. |
| C04-008 | Divider Load Desk | Predict how a parallel load changes a voltage divider’s output. |
| C04-009 | LED Current Desk | Account for LED forward voltage when choosing a series resistor. |
| C04-010 | Mixed Resistor Lab | Reduce a parallel pair and combine it with the series resistor. |
| C04-011 | RC Time Constant Desk | Choose a capacitor to reach a target time constant with a fixed resistor. |
| C04-012 | Capacitor Discharge Desk | Predict remaining capacitor voltage from the elapsed number of time constants. |
| C04-013 | Parallel Capacitor Desk | Choose two capacitors whose parallel capacitances add to the target. |
| C04-014 | Series Capacitor Desk | Choose a second capacitor to reach a target series capacitance. |
| C04-015 | Capacitor Energy Desk | Calculate stored energy and compare how voltage and capacitance affect it. |
| C04-016 | Charge Threshold Desk | Find the first whole time constant at which an RC circuit reaches a target voltage. |
| C04-017 | Low-Pass Cutoff Desk | Select capacitance to bring an RC filter cutoff into a requested band. |
| C04-018 | High-Pass Signal Desk | Predict output amplitude at DC, cutoff, and above cutoff. |
| C04-019 | Pulse Filter Desk | Identify which input pulses charge an RC filter past a switching threshold. |
| C04-020 | Two-Tone Filter Lab | Set a low-pass cutoff that passes the wanted tone while attenuating interference. |
| C04-021 | Diode Bias Desk | Predict conduction from anode and cathode voltages in a threshold model. |
| C04-022 | Half-Wave Rectifier Desk | Predict the output samples of an ideal diode rectifier. |
| C04-023 | Bridge Rectifier Desk | Predict full-wave output while accounting for two conducting diode drops. |
| C04-024 | Ripple Smoothing Desk | Choose the smallest capacitor that keeps estimated rectifier ripple within a limit. |
| C04-025 | Zener Regulation Desk | Check whether a shunt regulator’s Zener current falls within its allowed range. |
| C04-026 | Diode Clipper Desk | Predict the output of a diode limiter with fixed upper and lower bounds. |
| C04-027 | Diode Steering Desk | Identify the source that supplies a shared output after diode voltage drops. |
| C04-028 | Diode Clamper Desk | Shift a waveform to a reference voltage while preserving its swing. |
| C04-029 | Flyback Diode Desk | Orient a diode to give coil current a path after switch-off. |
| C04-030 | Diode Circuit Lab | Match rectification, signal conditioning, and protection circuits to their requirements. |
| C04-031 | Transistor Switch Desk | Choose a base resistor that meets the base current range of a simulated NPN switch. |
| C04-032 | Transistor Region Desk | Identify cutoff, active operation, and saturation from base drive and load limit. |
| C04-033 | MOSFET Gate Desk | Use gate-to-source voltage to distinguish cutoff, weak drive, and adequate load drive. |
| C04-034 | MOSFET Loss Desk | Choose the largest on-resistance that fits a conduction loss budget. |
| C04-035 | Push-Pull Switch Desk | Drive high, low, or high impedance without shorting the supply. |
| C04-036 | PWM Duty Desk | Set the duty cycle of a fixed-height pulse to reach a target average voltage. |
| C04-037 | Dead-Time Switch Desk | Find the shortest switch transition delay that prevents overlapping conduction. |
| C04-038 | Open-Drain Bus Desk | Predict a shared line’s logic level from its sinks and pull-up resistor. |
| C04-039 | Pull-Up Resistor Desk | Choose a pull-up that satisfies both sink current and bus rise time limits. |
| C04-040 | Switching Design Lab | Match duty cycle, dead time, and conduction loss requirements across three designs. |
| C04-041 | Inverting Amplifier Desk | Choose the feedback resistor to reach a signed output voltage. |
| C04-042 | Non-Inverting Amplifier Desk | Set a feedback ratio that amplifies an input while preserving its polarity. |
| C04-043 | Amplifier Rail Desk | Predict the actual output of an amplifier limited by its supply rails. |
| C04-044 | Amplifier Slew Desk | Predict the transient output of an amplifier with a limited rate of change. |
| C04-045 | Amplifier Offset Desk | Calculate how a small input offset changes the amplified output. |
| C04-046 | Differential Amplifier Desk | Amplify the difference between two inputs and see how a shared signal cancels. |
| C04-047 | Common-Mode Rejection Desk | Calculate the input-equivalent signal that leaks through a finite rejection ratio. |
| C04-048 | Amplifier Bandwidth Desk | Estimate small-signal bandwidth as the amplifier gain changes. |
| C04-049 | Summing Amplifier Desk | Mix two independently weighted input signals in an inverting amplifier. |
| C04-050 | Amplifier Design Lab | Choose a gain that meets signal swing and bandwidth requirements together. |
| C04-051 | Active Low-Pass Desk | Predict how much amplitude passes at three frequencies relative to cutoff. |
| C04-052 | Active High-Pass Desk | Measure how a high-pass filter blocks constant input and passes higher frequencies. |
| C04-053 | Band-Pass Filter Desk | Combine buffered high-pass and low-pass stages to predict their amplitude response. |
| C04-054 | Notch Selectivity Lab | Choose the lowest quality factor that preserves a neighboring signal while rejecting the notch center. |
| C04-055 | All-Pass Phase Desk | Measure phase lag while the signal keeps its amplitude. |
| C04-056 | Filter Roll-Off Desk | Infer low-pass filter order from stopband measurements one decade apart. |
| C04-057 | Filter Group Delay Desk | Estimate group delay from the change in phase across a frequency interval. |
| C04-058 | Filter Rise Time Desk | Predict the 10% to 90% step rise time from single-pole bandwidth. |
| C04-059 | Filter Settling Time Desk | Predict when a single-pole response settles within a specified error band. |
| C04-060 | Filter Design Lab | Select a cutoff that preserves a desired tone and suppresses an unwanted tone. |
| C04-061 | Regulator Dropout Desk | Predict the output of a linear regulator as its supply headroom changes. |
| C04-062 | Regulator Thermal Desk | Estimate junction temperature from power dissipation and thermal resistance. |
| C04-063 | Buck Converter Desk | Choose the switch duty cycle that produces a target voltage in an ideal buck converter. |
| C04-064 | Boost Converter Desk | Choose an on-time fraction that raises the input to a specified voltage. |
| C04-065 | Inverting Buck-Boost Desk | Match negative output targets below, at, and above the input magnitude. |
| C04-066 | Inductor Ripple Desk | Compare buck inductor ripple as switch on-time and inductance change. |
| C04-067 | Output Ripple Desk | Estimate the output voltage ripple from current ripple, switching period, and ideal capacitance. |
| C04-068 | Converter Efficiency Desk | Compare measured input and output power to find efficiency and loss. |
| C04-069 | Peak Current Limit Desk | Find the maximum steady load for a given peak limit and inductor ripple. |
| C04-070 | Buck Power Design Lab | Select an output stage that meets peak current and voltage ripple limits together. |
| C04-071 | Comparator Threshold Desk | Convert a sequence of voltage samples into a logic trace using a fixed reference. |
| C04-072 | Schmitt Trigger Desk | Trace the retained logic output between two switching thresholds. |
| C04-073 | Window Comparator Desk | Classify sampled voltages against both bounds of a reference window. |
| C04-074 | Switch Debounce Desk | Trace how a consecutive-sample filter rejects contact bounce. |
| C04-075 | Retriggerable Pulse Desk | Predict when a fixed-width pulse ends after repeated triggers. |
| C04-076 | Non-Retriggerable Pulse Desk | Identify which triggers a fixed-width one-shot accepts and when its final pulse ends. |
| C04-077 | PWM Heating Desk | Predict average resistive heating from pulse voltage and duty cycle. |
| C04-078 | Sample-and-Hold Desk | Trace the stored voltage as a control signal alternates between sample and hold. |
| C04-079 | Sample Hold Droop Desk | Calculate voltage loss during a hold from leakage current, duration, and capacitance. |
| C04-080 | Hold Capacitor Design Lab | Choose a capacitor that meets acquisition time and hold droop limits. |
| C04-081 | SAR Conversion Desk | Trace the bit trials of a three-bit successive approximation ADC. |
| C04-082 | Flash ADC Desk | Encode the parallel results of three comparators into a two-bit code. |
| C04-083 | R–2R Ladder DAC Desk | Add binary-weighted contributions to find the voltage produced by a three-bit ladder. |
| C04-084 | ADC Code Step Desk | Calculate the voltage width of an ideal ADC code bin from input span and bit depth. |
| C04-085 | ADC Calibration Desk | Correct a digitized voltage reading for signed offset and gain error. |
| C04-086 | ADC Missing Code Desk | Diagnose a missing ADC code from adjacent transition voltages. |
| C04-087 | ADC Reference Drift Desk | Recover an input voltage using the measured rather than nominal reference. |
| C04-088 | DAC Monotonicity Desk | Find downward voltage steps in a DAC measured at increasing codes. |
| C04-089 | DAC Settling Trace Desk | Find when measured DAC error enters and stays within tolerance after a code change. |
| C04-090 | ADC Selection Lab | Choose an ADC that meets voltage resolution and sampling requirements together. |
| C04-091 | Divider Fault Desk | Diagnose an open resistor from a divider midpoint measurement. |
| C04-092 | LED Fault Desk | Distinguish open, shorted, and healthy LEDs from voltage and current measurements. |
| C04-093 | MOSFET Switch Fault Desk | Diagnose a low-side switch from drain measurements at both gate states. |
| C04-094 | Capacitor Fault Desk | Diagnose an open or shorted capacitor from early and late step-response samples. |
| C04-095 | Relay Coil Fault Desk | Identify an open, low-resistance, or healthy relay coil from steady voltage and current. |
| C04-096 | Supply Sag Desk | Separate excessive source resistance from a low supply set point. |
| C04-097 | Ground Return Fault Desk | Locate a high-resistance return connection using adjacent voltage readings under load. |
| C04-098 | Amplifier Chain Fault Desk | Locate a stage with reduced gain using successive amplitude measurements. |
| C04-099 | Bench Supply Limit Desk | Diagnose voltage regulation, current limiting, and their boundary from supply settings and load. |
| C04-100 | Circuit Troubleshooting Lab | Isolate supply, gain, and return faults using measurements from a complete signal chain. |

## Sensors & Measurement

| Slot | Studio | Activity |
| --- | --- | --- |
| C05-001 | Sensor Calibration Bench | Calibrate against known temperatures. |
| C05-002 | Offset & Check | Compare a thermostat reading with a reference. |
| C05-003 | Sensor Sensitivity Desk | Find signed sensitivity from two temperature readings. |
| C05-004 | Sensor Display Resolution Desk | Predict whether a temperature change crosses a display rounding boundary. |
| C05-005 | Sensor Repeatability Desk | Check the spread of repeated measurements against a tolerance. |
| C05-006 | Sensor Hysteresis Desk | Locate the largest output gap between matched upward and downward temperature sweeps. |
| C05-007 | Sensor Drift Desk | Separate a fixed offset from a change over time at a stable reference. |
| C05-008 | Sensor Linearity Desk | Locate the largest absolute deviation from a specified linear calibration. |
| C05-009 | Sensor Response Time Desk | Find the first sampled crossing of a 90% step-response threshold. |
| C05-010 | Sensor Selection Lab | Choose a sensor that meets input resolution and response time requirements. |
| C05-011 | RTD Resistance Desk | Convert resistance to temperature using a linear RTD calibration. |
| C05-012 | RTD Lead Compensation Desk | Correct a two-wire RTD measurement for resistance in both leads. |
| C05-013 | NTC Calibration Desk | Convert a thermistor resistance to temperature using a nonlinear calibration table. |
| C05-014 | NTC Interpolation Desk | Estimate temperature between neighboring thermistor calibration points. |
| C05-015 | Thermistor Self-Heating Desk | Estimate measurement-induced temperature rise from power and dissipation factor. |
| C05-016 | Thermocouple Reference Desk | Recover the sensing junction temperature from signed voltage and reference temperature. |
| C05-017 | Analog Temperature Offset Desk | Recover temperature from a voltage with a fixed offset at zero. |
| C05-018 | Signed Temperature Register Desk | Decode a two’s-complement temperature byte and apply its scale. |
| C05-019 | Temperature Current Loop Desk | Scale a 4–20 mA transmitter reading to its configured temperature range. |
| C05-020 | Sensor Excitation Design Lab | Choose a current that meets sensor voltage and self-heating limits. |
| C05-021 | Load Cell Force Desk | Convert bridge voltage to force using rated sensitivity and excitation. |
| C05-022 | Load Cell Tare Desk | Capture an empty container reading and subtract it to determine net force. |
| C05-023 | Load Cell Creep Desk | Express the change under constant load as a signed percentage of full scale. |
| C05-024 | Strain Gauge Factor Desk | Convert a resistance change to signed microstrain using the gauge factor. |
| C05-025 | Quarter-Bridge Strain Desk | Estimate the signed differential voltage of a one-active-gauge bridge. |
| C05-026 | Half-Bridge Strain Desk | Calculate signed output from two active gauges wired with opposing contributions. |
| C05-027 | Bridge Common-Mode Desk | Check readout input range using the average of the two bridge node voltages. |
| C05-028 | Load Cell Gain Desk | Choose gain that resolves a small bridge signal and avoids full-load clipping. |
| C05-029 | Load Cell Capacity Desk | Choose a load cell rating that covers gross force and a stated margin. |
| C05-030 | Weighing System Design Lab | Match load capacity and readout resolution to a weighing task. |
| C05-031 | Gauge Pressure Desk | Convert an absolute measurement to signed gauge pressure using the local atmosphere. |
| C05-032 | Filter Pressure Drop Desk | Decide whether a filter needs service by comparing its pressure drop to a threshold. |
| C05-033 | Hydrostatic Depth Desk | Estimate liquid depth from pressure relative to the surface and fluid density. |
| C05-034 | Sealed Tank Level Desk | Cancel headspace pressure using two readings to recover the liquid depth. |
