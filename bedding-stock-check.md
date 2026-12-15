# How many bedding sets can ship? · 床品现货能配齐多少套？

## Count one print and size at a time · 按花色和尺寸分开算

Use one row per print and size. Count only matching pieces available for this order after reservations and quality checks. Confirm the fabric, finished dimensions and print for each piece. Specify whether the pack includes a **filled comforter** or an **empty duvet cover**.

每个花色、每种尺寸各填一行。扣除已预留和质检不合格的货，只计本次能调配的匹配单品。逐件核对面料、成品尺寸和花色，写清整套包含**有填充物的被子**还是**空被套**。

Divide each available quantity by the number needed per set. Round each result down. The smallest result is the maximum number of complete sets. If two sizes share pillowcases, allocate each case only once.

每种单品的可用件数除以每套所需件数，分别向下取整，最小值就是最多可配的套数。若两个尺寸共用同款枕套，分配时每只只计一次。

## Worked example · 齐套示例

For one print in one size, a warehouse has 90 fitted sheets, 140 matching pillowcases and 60 filled comforters. Compare these two packing options using the same stock.

同一花色、同一尺寸有 90 张床笠、140 只配套枕套和 60 条同款填充被。下表用同一批库存分别试算两种装法。

| Pack contents / 每套组成 | Calculation / 算法 | Complete sets / 齐套数 |
| --- | --- | --- |
| 1 fitted sheet + 2 pillowcases / 1 张床笠和 2 只枕套 | min(90, 140 ÷ 2) | **70** |
| Add 1 filled comforter / 每套再加 1 条填充被 | min(90, 140 ÷ 2, 60) | **60** |

Packing 60 sets with comforters leaves 30 sheets and 20 cases, enough for 10 more sets without comforters. Confirm that the buyer accepts mixed packs before combining them.

先配 60 套带被款，还剩 30 张床笠和 20 只枕套，最多再配 10 套不带被款。混装前请先确认买方接受两种组合。

## Spreadsheet check · 表格验算

Enter available sheets in A2, cases in B2 and filled comforters in C2. Use whole numbers and enter zero only for confirmed zero stock. Leave a cell blank if you still need a count. These formulas assume two cases per set and return a blank while a required count is missing.

A2 填床笠可用件数，B2 填枕套只数，C2 填填充被条数。请填非负整数，确认无货才填 0。未核实的留空。以下公式按每套两只枕套计算，缺少必需数量时保持空白。

| Pack / 组合 | Formula / 公式 |
| --- | --- |
| Sheet and two cases / 床笠加一对枕套 | `=IF(COUNT(A2:B2)=2,MIN(A2,INT(B2/2)),"")` |
| Include one comforter / 另含一条填充被 | `=IF(COUNT(A2:C2)=3,MIN(A2,INT(B2/2),C2),"")` |

## Copyable inquiry · 可复制询价模板

### English

> Could you check ready stock for [print] in [size and unit]? Our pack needs one fitted sheet for a mattress [width × length × thickness], [count] matching pillowcases [finished size] and [filled comforter / duvet cover / neither]. Please confirm the fabric, pocket depth and available pieces per item. For a filled comforter, include the fill material and weight.
>
> How many complete sets can ship now? Please list the minimum per print and size, whether we can mix prints, and the earliest bulk dispatch date. For each carton, give the set count, outer dimensions and gross weight. Flag any partial carton.
>
> Can you send one complete sample from this stock to [city, postal code, country]? Please list the sample cost, freight, dispatch date and estimated transit time separately.

### 简体中文

> 您好，想核实［花色］［尺寸及单位］的现货。每套需要 1 张适配［床垫宽 × 长 × 厚］的床笠、［数量］只配套枕套［成品尺寸］，以及［填充被／空被套／两者都不用］。请确认面料、床笠包深和各单品可用件数。带填充被的款式请注明填充物和重量。
>
> 现在可以配齐多少套？请按花色和尺寸列出起订量，说明能否混花色、大货最早何时发出。请提供每箱套数、外箱尺寸和毛重，尾箱如未装满请单列。
>
> 能否从这批现货中取一整套寄往［城市、邮编、国家］？请分列样费、运费、发样日期和预计运输天数。谢谢！


## Using a sourcing agent

If you want help checking stock in China, [SourcedCN’s fitted sheet inquiry form](https://sourcedcn.com/sourcing/fitted-sheet-sets?utm_source=github) accepts partial measurements. Leave customer names and confidential designs out of the first inquiry.
