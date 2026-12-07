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

## Run it on Netlify (shared history + password)

On Netlify, everyone who knows the office password sees the same past lunches, stored in Netlify Blobs. Passwords are checked on the server.

**Easiest (drag and drop):** sign in at [app.netlify.com/drop](https://app.netlify.com/drop) and drop `bayorbayor-netlify.zip` (or this whole folder). Or connect this GitHub repo to Netlify.

**First time you open the site**, it asks you to choose:
- an **office password**, to share with everyone
- an **admin password**, only for you

**To change the office password later**, scroll to the bottom of the app, type your admin password and the new office password. Everyone else will be asked for the new one.

## Other ways to open it

Opened anywhere else (GitHub Pages, or the file on your computer), it still works, but past lunches are saved on that device only and the password lock is a light one.
