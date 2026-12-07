# bayorbayor

What we eat on a daily basis, and easy to calculate hehe :)

A one-page app for splitting the office lunch bill. Each person's share includes Malaysian SST, and you can share the result to WhatsApp.

## Features

- Add people and what each of them ordered
- Per-item **SST** (6% by default, adjustable). Untick items that aren't taxed
- Optional **service charge** (10% by default), with or without SST charged on it
- Optional **delivery fee**, split equally or by order size
- Optional **packing charge**, per item or as a total
- Optional **discount / voucher**, shared out by order size
- Optional rounding to the nearest 5 sen
- **Check against receipt**: confirms the split adds up to the bill
- Date, restaurant, "Pay to" and **Created by**, so you can see who recorded each lunch
- **Past lunches**: save each lunch by date, search by name, food, restaurant or creator, filter by month, and open an old lunch to check or reshare it
- Export as a **PNG receipt**, copy as **WhatsApp-formatted text**, or open WhatsApp with the message ready

## Use it

It's a single `index.html` with no build step. Open it in a browser, or turn on GitHub Pages:
**Settings → Pages → Source: Deploy from a branch → `main` / root**.

Data (including past lunches) is saved in your browser's local storage only, so history stays on the device you used.
