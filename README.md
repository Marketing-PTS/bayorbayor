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

On Netlify, everyone who knows the password sees the same past lunches. They're stored in Netlify Blobs, and the password is checked on the server.

1. In Netlify: **Add new project → Import an existing project → GitHub →** pick `bayorbayor`. Leave the build settings as they are and deploy.
2. Go to **Project configuration → Environment variables → Add a variable**:
   - Key: `APP_PASSWORD`
   - Value: the password your office will use
3. Go to **Deploys → Trigger deploy → Deploy project**, so the password takes effect.
4. Share the `*.netlify.app` link in the WhatsApp group with the password.

To change the password later, edit `APP_PASSWORD` and redeploy. Everyone will be asked for the new one.

## Other ways to open it

Opened anywhere else (GitHub Pages, or the file on your computer), it still works, but past lunches are saved on that device only and the password lock is a light one.
