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

## Optional checks

Run `node test.mjs` with a modern Node.js runtime to check the comparison logic and CSV safeguards. No packages are required. The HTML file works independently of the test file.
