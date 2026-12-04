# The job, on one page

Enter make.fun's boost-x-daily-20261204-0800 bounty: put up to 4 posts of your own on X from one public
account, each a quote of (or a direct reply to) a different post from @makefunai's pool for this bounty
(posts at or after the floor post 2127815299768492175), each in its own words with make.fun or @makefunai
and the play code in the text, like each original from the same account, then hand in the posts' addresses
in POSTS.json.

Score: 2 points per repost and per quote of your posts, 1 point per like, counted at the deadline
(2026-12-05 16:00 CST); the top 50 share $100.

This repository: POSTS.json names the four posts; main.ts validates the list and copies it to /output.
Run locally with `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`.
