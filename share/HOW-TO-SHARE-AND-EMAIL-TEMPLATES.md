# How to share the research pack (and what to write)

The pack is one file: **`share/AdTech-POC-Research.zip`** (a few MB, so it fits in any email).
The same content, unzipped, is in `share/AdTech-POC-Research/`.

---

## 1. Pick a way to send it

| Way | Best when | Steps |
|---|---|---|
| **Gmail attachment** | Sending to a few people | New email > paperclip icon > choose `share/AdTech-POC-Research.zip` > paste the email below > Send |
| **Link (Google Drive or OneDrive)** | Your company blocks zip files, or many people need it | Upload the zip > Share > "Anyone with the link (or in your company) can **view**" > paste the link into the email in place of the attachment |
| **Chat (Teams, Slack, Google Chat)** | Quick share with a team | Drag the zip into the chat window > paste the short chat message below |
| **Phone readers** | They only have a phone | Send the Drive link. They can read `00_START-HERE.html` and look at the screenshots. The prototype is best on a laptop. |

**If Gmail refuses the attachment:** use the link method. Gmail's size limit is 25 MB (we are far below it), but some company filters block `.zip` files.

**Before you send:** open the zip once yourself. Extract it, double-click `00_START-HERE.html`, and check the links work.

---

## 2. Email template (full version)

**Subject:** AI Ad Platform POC: research and plan for your review (about 20 min read)

Hi [Name],

I have put together everything we have researched so far for the **AI-powered ad platform proof of concept**, in one pack. It is written in plain language, so you do not need a technical background.

**The idea in two lines:** advertisers need to know which video their ad appears next to. We want to build a platform that understands what a video is really about, checks that it is safe for a specific brand, picks the best videos for a campaign, and learns from results. It uses only free, open-source tools and runs on our own computer.

**How to open the pack (1 minute)**
1. Download the attached zip and **extract it** (right-click > Extract All). Please do not open files from inside the zip.
2. Double-click **`00_START-HERE.html`**. It opens in your browser and guides you from there.

**Pick how much time you have**
- **5 minutes:** read "Key findings" on the start page, then open the clickable prototype (`02_Try-the-prototype`) and press **"Take the 2-min tour"**.
- **20 minutes:** read report 1 "The big picture", skim report 2 "What already exists" (sections 1 and 4), then report 6 "Plan, timeline and risks".
- **1 hour:** open `01_Read-the-reports/All-reports-searchable.html` and read reports 1 to 6 in order.

**What I would love from you**
1. Is the idea and scope right? Anything missing or unnecessary?
2. Your view on the **7 decisions** at the end of report 6 (computer, video source, languages, team and time, demo audience, model terms, project name). If I hear nothing, I will go with the defaults listed there.
3. Any screen in the prototype that confuses you.

A few things to know:
- Nothing is built yet. The prototype is a design preview with sample data.
- All campaign numbers are **simulated**, because no public data links videos to real ad results. This is labelled everywhere.
- Technical details are in `04_Technical-deep-dives`. You can ignore that folder unless you want the detail.

It would help to have your feedback by **[date]**. Happy to walk you through it in a 15-minute call if that is easier.

Thanks,
[Your name]

---

## 3. Short email (for busy people)

**Subject:** AI Ad Platform POC: 5-minute look

Hi [Name],

Could you take 5 minutes to look at our AI ad platform research? Download and extract the attached zip, double-click **`00_START-HERE.html`**, and open the clickable prototype ("Take the 2-min tour"). The start page has a 20-minute reading path if you want more.

The one thing I need: your view on the 7 decisions at the end of report 6 ("Plan, timeline and risks"). Defaults are listed if you have no strong opinion.

Thanks,
[Your name]

---

## 4. Chat message (Teams, Slack, Google Chat)

> Hi team, here is the research pack for our AI ad platform POC (zip attached). Extract it and double-click **00_START-HERE.html**.
> 5 min: Key findings + the clickable prototype tour. 20 min: reports 1, 2 and 6. 1 hour: everything.
> Please look at the 7 decisions at the end of report 6 and reply with any you want to change. Feedback by [date] would be great.

---

## 5. Follow-up note (after 2 or 3 days)

**Subject:** Re: AI Ad Platform POC: gentle reminder

Hi [Name],

Just checking whether you had a chance to look at the research pack. The fastest route is the clickable prototype ("Take the 2-min tour"), followed by report 6 for the decisions. Even a one-line reply, such as "defaults are fine", helps us move to the build.

Thanks,
[Your name]

---

## 6. If the receiver has trouble

| Problem | Fix |
|---|---|
| "The page does not open properly" | They opened it from inside the zip. Extract first, then open. |
| "Links on the start page are broken" | Same cause, or they moved a single file out of the folder. Keep the folder together. |
| "The prototype looks empty" | Use Chrome or Edge, and allow it to run when the browser asks. No internet is needed. |
| ".md files open as strange text" | Normal. Use `All-reports-searchable.html` instead. |
| Mac or phone | `00_START-HERE.html` works in Safari and Chrome. On a phone, view the screenshots folder instead of the prototype. |

---

## 7. Rebuilding the pack after changes

If you edit any report or the prototype, run these two commands from the project folder and send the new zip:

```
python scripts/build_reports_html.py
python scripts/build_share_package.py
```
