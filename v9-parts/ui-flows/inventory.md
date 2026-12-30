# Inventory

Two lists: what existed before, and what this library has now.

## 1. The “Try it” screens that existed

Each name is one interactive screen of the case page. The data is in `design-opus/site/assets/cases.js`.

| Case | Try-it screens | Count | File | Real or recreated |
|---|---|---|---|---|
| EY Fabric | funnel, replay, before, ready, after, thin, guided, backlog | 8 | `design-opus/site/cases/ey-fabric.html` | Recreated (the real screens are confidential) |
| Chek | outside, inside, hub, pay, limit, moves, help, block | 8 | `design-opus/site/cases/chek.html` | Recreated on the page; the real captures are in `design-opus/site/assets/img/` and `v9/img/ui/` |
| DollarCity | before, results, filters, product, request, video, mine, queue, review, expand, roles | 11 | `design-opus/site/cases/dollarcity.html` | Recreated on the page; the real captures are in `design-opus/site/assets/img/` and `v9/img/ui/` |
| Customs El Salvador | request, file, office, pass, gate, incident, log | 7 | `design-opus/site/cases/customs.html` | Recreated (no real captures in the archive) |
| Blockchain 3D | space, search, plant, pin, object, photo, list, visit, add | 9 | `design-opus/site/cases/blockchain.html` | 8 use the first design files (wireframes), `add` is recreated |
| Second Brain | none | 0 | none | No screens exist. Built from the brief |
| Total | | 43 | | |

The Blockchain wireframes are not used in this library. Federico asked for the 3D style and no wireframes.

## 2. The flows of this library

| Case | Flows | Screens | Real | Reconstructed |
|---|---|---|---|---|
| EY Fabric | 8 | 32 | 0 | 32 |
| Chek | 12 | 41 | 12 | 29 |
| DollarCity | 11 | 38 | 15 | 23 |
| Customs El Salvador | 8 | 29 | 0 | 29 |
| Blockchain 3D | 7 | 24 | 0 | 24 |
| Second Brain | 10 | 32 | 0 | 32 |
| Total | 56 | 196 | 27 | 169 |

“Real” counts the steps that show a capture. They use 22 different files, because some captures appear in two flows.

### EY Fabric

| Flow | Group | Screens | File | Real captures |
|---|---|---|---|---|
| Search the catalog | Catalog | 3 | `flows/ey/search-the-catalog.html` | none, reconstructed |
| The form, before | Request | 2 | `flows/ey/the-old-form.html` | none, reconstructed |
| Request an item | Request | 7 | `flows/ey/request-an-item.html` | none, reconstructed |
| Request a license | Request | 4 | `flows/ey/request-a-license.html` | none, reconstructed |
| Use the resource | Use | 4 | `flows/ey/use-the-resource.html` | none, reconstructed |
| Publish an item | Create | 5 | `flows/ey/publish-an-item.html` | none, reconstructed |
| Find the drop | Measure | 4 | `flows/ey/find-the-drop.html` | none, reconstructed |
| Rank the work | Measure | 3 | `flows/ey/rank-the-work.html` | none, reconstructed |

### Chek

| Flow | Group | Screens | File | Real captures |
|---|---|---|---|---|
| Ask for the card | Get the card | 5 | `flows/chek/open-the-card.html` | none, reconstructed |
| Activate the card | Get the card | 5 | `flows/chek/activate-the-card.html` | none, reconstructed |
| Read the card | Use it | 4 | `flows/chek/read-the-card.html` | 1: `ck-home`, 2: `ck-credit`, 4: `ck-due` |
| Show the card data | Use it | 2 | `flows/chek/show-the-data.html` | 1: `ck-home` |
| Pay with the phone | Use it | 3 | `flows/chek/pay-by-phone.html` | 1: `ck-nfc`, 2: `ck-near` |
| Choose the instalments | Use it | 3 | `flows/chek/choose-the-instalments.html` | none, reconstructed |
| See the movements | Use it | 2 | `flows/chek/see-the-movements.html` | 1: `ck-moves`, 2: `ck-detail` |
| Read the statement | Pay it | 3 | `flows/chek/read-the-statement.html` | 1: `ck-months` |
| Pay what you owe | Pay it | 4 | `flows/chek/pay-the-debt.html` | 1: `ck-due` |
| Learn with your own numbers | Learn | 3 | `flows/chek/learn-with-your-numbers.html` | none, reconstructed |
| Change the limit | Control | 3 | `flows/chek/change-the-limit.html` | none, reconstructed |
| Block the card | Control | 4 | `flows/chek/block-the-card.html` | 1: `ck-help`, 2: `ck-block` |

### DollarCity

| Flow | Group | Screens | File | Real captures |
|---|---|---|---|---|
| One case, three tabs | Before | 3 | `flows/dollarcity/before-three-tabs.html` | none, reconstructed |
| Receive an alarm | Alarms | 3 | `flows/dollarcity/receive-an-alarm.html` | none, reconstructed |
| Search a sale | Investigate | 3 | `flows/dollarcity/search-a-sale.html` | 1: `dc-filters`, 2: `dc-results`, 3: `dc-select` |
| Find a product | Investigate | 3 | `flows/dollarcity/find-a-product.html` | 1: `dc-product`, 2: `dc-product-results`, 3: `dc-filters-item` |
| Request a video | Get the video | 4 | `flows/dollarcity/request-a-video.html` | 1: `dc-new`, 4: `dc-queue` |
| Follow a video | Get the video | 4 | `flows/dollarcity/follow-a-video.html` | 1: `dc-select`, 2: `dc-queued`, 3: `dc-ready`, 4: `dc-review` |
| The download queue | Get the video | 3 | `flows/dollarcity/the-queue.html` | 1: `dc-queue` |
| My video requests | Get the video | 3 | `flows/dollarcity/my-requests.html` | 1: `dc-mine` |
| Review a sale | Investigate | 4 | `flows/dollarcity/review-a-sale.html` | 1: `dc-review` |
| Make a claim | Claim | 4 | `flows/dollarcity/make-a-claim.html` | none, reconstructed |
| Four roles, one tool | The team | 4 | `flows/dollarcity/four-roles.html` | none, reconstructed |

### Customs El Salvador

| Flow | Group | Screens | File | Real captures |
|---|---|---|---|---|
| Start a request | The procedure, on the web | 5 | `flows/customs/start-a-request.html` | none, reconstructed |
| Build the file | The procedure, on the web | 4 | `flows/customs/build-the-file.html` | none, reconstructed |
| The officer decides | The procedure, on the web | 4 | `flows/customs/the-officer-decides.html` | none, reconstructed |
| All the files | The procedure, on the web | 3 | `flows/customs/all-the-files.html` | none, reconstructed |
| The boarding pass | The boarding pass, on the phone | 3 | `flows/customs/the-boarding-pass.html` | none, reconstructed |
| The scanner | At the border, the scanner | 4 | `flows/customs/the-scanner.html` | none, reconstructed |
| One incident, one answer | At the border, the scanner | 3 | `flows/customs/one-incident.html` | none, reconstructed |
| The next shift | At the border, the scanner | 3 | `flows/customs/the-next-shift.html` | none, reconstructed |

### Blockchain 3D

| Flow | Group | Screens | File | Real captures |
|---|---|---|---|---|
| Enter the city | The map | 3 | `flows/blockchain/enter-the-city.html` | none, reconstructed |
| Search a place | The map | 3 | `flows/blockchain/search-a-place.html` | none, reconstructed |
| Leave a moment | Leave a moment | 6 | `flows/blockchain/leave-a-moment.html` | none, reconstructed |
| Open a story | Visit | 4 | `flows/blockchain/open-a-story.html` | none, reconstructed |
| Inside a place | Visit | 4 | `flows/blockchain/inside-a-place.html` | none, reconstructed |
| Another world | Visit | 2 | `flows/blockchain/another-world.html` | none, reconstructed |
| The world and its screens | How it was built | 2 | `flows/blockchain/how-it-was-built.html` | none, reconstructed |

### Second Brain

| Flow | Group | Screens | File | Real captures |
|---|---|---|---|---|
| Concepts | The audit | 3 | `flows/brain/concepts.html` | none, reconstructed |
| Perceptions | The audit | 3 | `flows/brain/perceptions.html` | none, reconstructed |
| Usability | The audit | 3 | `flows/brain/usability.html` | none, reconstructed |
| Severity | The audit | 3 | `flows/brain/severity.html` | none, reconstructed |
| Inputs for consistency | The audit | 3 | `flows/brain/inputs.html` | none, reconstructed |
| Ask, and approve | The inputs, applied | 5 | `flows/brain/ask-and-approve.html` | none, reconstructed |
| One library | The inputs, applied | 4 | `flows/brain/one-library.html` | none, reconstructed |
| Make it repeat | The inputs, applied | 3 | `flows/brain/make-it-repeat.html` | none, reconstructed |
| What it can touch | The inputs, applied | 2 | `flows/brain/what-it-can-touch.html` | none, reconstructed |
| The plan to measure | What comes next | 3 | `flows/brain/the-plan-to-measure.html` | none, reconstructed |
