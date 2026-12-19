# Factory quote comparison kit

A free, offline worksheet for comparing **three factory quotes for the same first order**. Check the quantity required for each design, one-off tooling, other charges and where each supplier's responsibility ends. The kit also includes an [English and Chinese RFQ template](RFQ-template.md).

## Start in a browser

1. Download [index.html](index.html) using GitHub's **Download raw file** button, or select **Code → Download ZIP** and unzip the folder.
2. Open the local file in a browser. No installation, login, spreadsheet program or internet connection is required.
3. Select **Try example** to see a completed comparison. Select **Clear** before entering your own figures.
4. Enter quantities in design order. For example, `300, 200, 500` means 300 of design 1, 200 of design 2 and 500 of design 3. Use `1000` for a single design with one thousand units.
5. Use the same specification and delivery basis for all three quotes. Use a decimal point for prices. Blank charges stay unconfirmed. A zero means the supplier confirmed no additional charge.
6. **Export CSV** before closing the page. The file includes the figures you entered, checks and calculations. Store it securely. The page does not save or upload entries.

## Worked example

An importer needs 1,000 folding cartons across three prints. All figures below are fictional, in USD, with the same delivery term and named point. Each factory accepts the requested split.

| Factory | Per carton | Tooling for all prints | Other charges | First order | Effective unit cost |
| --- | ---: | ---: | ---: | ---: | ---: |
| A | 1.20 | 80 | 20 | 1,300 | 1.300 |
| B | 1.16 | 160 | 25 | 1,345 | 1.345 |
| C | 1.28 | 0 | 10 | 1,290 | 1.290 |

B has the lowest printed unit price. C has the lowest subtotal for this order. Increase C's minimum order quantity (MOQ) to 250 per print and the tool flags design 2. Its requested 200 units fall short. Ask whether the factory can waive the shortfall, combine prints or revise its quote.

## How the worksheet decides

- **First-order subtotal** = total units × unit price + combined tooling + other charges for the order.
- **Effective unit cost** = first-order subtotal ÷ total units, rounded to six decimal places. Ranking uses the unrounded subtotal. The worksheet accepts up to six decimal places for monetary inputs.
- All three minimums and charges must be confirmed before a lowest subtotal is identified. A provisional amount may still appear for a quote that misses a minimum.
- Currency codes and delivery descriptions must match across offers. Case and repeated spaces are ignored. Enter the named location as well as the delivery term. The tool compares the text you supply and cannot verify the underlying agreement.
- Use one price and one MOQ per supplier across the designs. If each print has its own price, MOQ or construction, request a breakdown and run a separate comparison for each. Count shared charges only once across the full order. Ask separately about total-order minimums.
- The worksheet makes no currency conversion and does not estimate freight, taxes or duties. Only explicitly entered costs are counted. Ask suppliers to identify every exclusion, who owns paid tooling, the quote expiry date and how reorders are priced.

## Prepare a comparable request

Send the [bilingual template](RFQ-template.md) to each supplier with the same revision number. For a shorter English draft, use [SourcedCN's RFQ builder](https://sourcedcn.com/rfq?utm_source=github). If the seller and production workshop may be different businesses, use [these supplier verification questions](https://sourcedcn.com/guides/china-manufacturer-or-trading-company?utm_source=github) before comparing production claims.

For multi-piece orders, check the stock of each component first. The [bilingual bedding example](bedding-stock-check.md) shows how to count matching sets by print and size and ask for a complete sample.

Use the [bilingual carton sample check](carton-sample-check.md) to compare inside dimensions, test reports and flat bundle volume before pricing corrugated shipping boxes.

## Replacing a supplier for a repeat order

Use the [bilingual sample checklist](reorder-sample-checklist.csv) to compare your last approved piece with two alternatives. Download the CSV, open it as UTF-8 and keep your filled copy private. Put the requirement in column B before you look at either seller's price. Record each sample's measurements and the date in columns C and D. Column E contains the corresponding questions in Chinese.

| Check | Last approved piece | Sample A | Sample B |
| --- | --- | --- | --- |
| Main piece | Fitted sheet | Bedspread | Fitted sheet |
| Pillowcases | Two, 50 × 70 cm each | Two, 50 × 70 cm each | Size unconfirmed |
| Next step | Keep as reference | Reject this pack | Measure both cases before approval |

This is a worked example. If you have only listing photos, leave unverified measurements blank. The [1688 bedding comparison](https://sourcedcn.com/guides/find-china-factory-from-product-photo?utm_source=github#bedding-photo) shows how to check the selected option when several suppliers show a similar print.

**换厂补货怎样核样？** 先在 B 列写下旧样必须满足的条件，再把两个候选样品的实测结果填入 C、D 列。示例中，A 的枕套尺寸相符，但主件是床盖，不能直接用于床笠补货。B 的主件相符，仍需实测枕套。不要把未核实的字段填成零。保留旧样和双方确认的新样编号，填好的表格无需上传。

## Check full cartons and the last partial carton

Download [packing-list.html](packing-list.html) with **Download raw file** and open it offline. Use **Try example**, then **Clear all** to start your own check. The sheet includes a supplier request in English and Chinese. It accepts up to six packing lines and exports the carton details to CSV.

**What if a 52-set order packs 12 sets per carton?** Four full cartons take 48 sets. Ask the factory for the packed measurements and gross weight of the remaining four sets in their own carton. That carton may be smaller, or it may use the same box with extra padding.

| Example packing line | Cartons | Units per carton | Outside cm | Gross kg per carton | Total m³ | Total kg |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| A · Full | 4 | 12 | 50 × 40 × 30 | 8 | 0.24 | 32 |
| A · Partial | 1 | 4 | 50 × 40 × 15 | 3 | 0.03 | 3 |
| B · Full | 3 | 20 | 60 × 40 × 25 | 10 | 0.18 | 30 |
| **Combined** | **8** | | | | **0.45** | **65** |

Multiply the outside length, width and height in centimetres by the number of identical cartons, then divide by 1,000,000 for cubic metres. Add the measured gross weights separately. These figures are illustrative. Keep each packing pattern on its own line. For mixed cartons, count each physical box once and itemise its contents separately.

If you change a quantity, re-enter that line’s partial carton measurements. Use one sheet per shipping option. Confirm the final packed measurements after any repacking or palletising. The worksheet is for planning. See the [packing list overview from the U.S. International Trade Administration](https://www.trade.gov/packing-list) and [DHL’s guide to chargeable weight](https://www.dhl.com/pt-en/home/global-forwarding/freight-forwarding-education-center/calculating-chargeable-weights.html).

Get a quote for direct delivery from each factory and another for delivery to the same warehouse in China. With those figures, [calculate the break-even freight price for combining orders from multiple suppliers](https://sourcedcn.com/guides/china-sample-shipping-cost?utm_source=github). Use the same final address and check which costs are included on each route.

## Buy ready-made sets or source the parts separately?

Download [sets-or-parts.html](sets-or-parts.html) with **Download raw file** and open it in your browser. Choose **Try example** for a stationery kit, or enter your own pack sizes and minimums. Use **Print** to keep a private copy. The calculator works offline and accepts two to six components.

For a trial run of 36 stationery kits, each kit needs a case, two pencils and one card. The prices below are fictional and in CNY. Both options deliver to the same place.

| Item | Packs to buy | Contents per pack | Cost per pack | Goods cost | Left after making 36 kits |
| --- | ---: | --- | ---: | ---: | --- |
| Ready-made kit | 6 | 6 kits | ¥54 | ¥324 | 0 kits |
| Case | 3 | 12 cases | ¥52 | ¥156 | 0 cases |
| Pencil | 3 | 25 pencils | ¥24 | ¥72 | 3 pencils |
| Card | 1 | 50 cards | ¥18 | ¥18 | 14 cards |

The ready-made route costs ¥324 + ¥12 for delivery, or **¥336**. The parts cost ¥246 + ¥60 for delivery and packing, or **¥306**. Another ¥30 for assembly would erase the saving. Check who will count, inspect and pack the kits. Compare [1688 trial order fees and delivery options](https://sourcedcn.com/1688-sourcing-agent-small-orders?utm_source=github) before approving a purchase.

**整套买还是拆开配？** 每套需要两支铅笔，36 套共需 72 支。按每包 25 支买 3 包，会剩 3 支。卡片也有余量，但笔袋刚好 36 个，只够配 36 套。这个示例里，拆配多出的分拣和组装费若达到 30 元，两种买法总额就相同。运费或杂费待核时请留空，核实无费用再填零。

## Optional checks

Run `node test.mjs` with a modern Node.js runtime to check the comparison logic and CSV safeguards. Run `node test-packing.mjs` to check carton counts, missing measurements and weight and volume totals. Run `node test-sets.mjs` to check the split order math. No packages are required. All three HTML files work independently of the test files.
