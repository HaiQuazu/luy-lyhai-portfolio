# Luy Lyhai - Personal Portfolio

A simple black-and-white personal portfolio website made
with HTML, CSS and JavaScript. No frameworks and no
libraries. My teacher approved using JavaScript, so the
site now has a mobile menu, dark mode, a project filter
and a contact-form message, all in one small file:
`js/main.js`. The layout is responsive: it changes for
tablet, phone and small phone screens (see
"Responsive design" below).
The skill and contact icons are real local files saved in
`images/icons/` inside the project. They are NOT loaded
from the network, so the site also works offline with no
internet. The project pictures are local files too, in
`images/projects/`.

Design: white background, black text, grey borders,
numbered section headings and simple bordered boxes.
The page design is black and white, but the skill and
contact icons keep their original brand colours.

## My skills shown on the site

Skills are shown in two groups, languages first:

- Languages: Dart, Kotlin, Java, C#, C++, PHP,
  JavaScript, HTML, CSS
- Frameworks & Tools: Flutter, Laravel, Node.js,
  Postman, VS Code, Visual Studio, Android Studio,
  Bootstrap, Firebase, Git, GitHub

Every icon is a local SVG file in `images/icons/`, in its
original brand colour. No icon is loaded from the network,
so the icons still show when you are offline.

Skill icons are from Devicon. Contact icons (GitHub,
Gmail, Telegram, Facebook, LinkedIn) are from Simple Icons. My profile
photo is the local file `images/profile.jpg` with a
white background, shown on the Home and About pages.

## My learning journey

The Home page shows all of my learning by year:

- 2023: C++ first, HTML, CSS and JavaScript
- 2024: Java and PHP
- 2025: Flutter, Dart and Laravel
- 2026: Learning now - HTML, CSS, JavaScript, Flutter,
  Dart, Laravel, C# and Kotlin. I am learning mobile
  Kotlin now.

## My information

- School: Royal University of Phnom Penh (RUPP)
- Course: Front-End Web Development I

## Contact platforms

- GitHub: github.com/HaiQuazu
- Gmail: haizin115@gmail.com
- Telegram: @luylyhai
- Facebook: facebook.com/luylyhai115
  (https://www.facebook.com/luylyhai115)
- LinkedIn: linkedin.com/in/luy-lyhai-b9b76b458
  (https://www.linkedin.com/in/luy-lyhai-b9b76b458)

## How to open the website

1. Unzip the folder.
2. Open the `luy-lyhai-portfolio` folder.
3. Double-click `index.html`. It opens in your web browser.
4. Use the menu at the top: Home, About, Projects,
   Journey, Contact. Journey jumps to the Learning
   Journey section on the Home page.

To edit the code, open the folder in VS Code.

## Folder structure

```text
luy-lyhai-portfolio/
  index.html       Home: intro, about, skills, projects,
                   learning journey
  about.html       About: profile, education, all skills
  projects.html    Projects: my project list
  contact.html     Contact: GitHub, Gmail, Telegram,
                   Facebook and a message form
  favicon.svg      LL logo shown in the browser tab
  css/
    style.css      One stylesheet for all four pages
  js/
    main.js        One JavaScript file for all four
                   pages, linked with defer
  images/
    profile.jpg    My profile photo, white background
    README.txt     What is in this folder
    icons/         Skill and contact icons (local SVG
                   files, not from the network)
    projects/      One picture for each project:
                   mombiz-collage-ui.jpg (3 app screens),
                   habit-collage-light-ui.jpg (3 app screens),
                   shirtshop-collage-ui.jpg (3 app screens),
                   salad-collage-caprese-ui.jpg (3 app screens),
                   edu-admin-collage-full-ui.jpg (3 app screens),
                   portfolio-home.jpg (real screenshot
                   of the home page)
  README.md        This file
```

## What I used from my lessons

- Semantic HTML: `header`, `nav`, `main`, `section`,
  `article`, `footer`
- Links, images with `alt` text, lists, and a contact
  form with labels and `required`
- One external stylesheet linked from every page
- CSS selectors, text styling and the box model
- Borders, `border-radius` and `:hover`
- Flexbox for the navigation and contact rows
- CSS Grid for the skill boxes
- A sticky header (`position: sticky`)
- Coloured local SVG icons inside a black-and-white design
- Project cards with a picture above each project title:
  every picture area is the same 4/3 shape
  (`aspect-ratio`). The five mobile apps each use one
  collage picture with 3 phone screens side by side,
  so the picture fills the whole area beautifully
  instead of one small phone picture in the middle.
  The `project-picture` class uses `width: 100%`,
  `height: 100%` and `object-fit: cover`, so the
  collage fills the 4/3 area without stretching
- Media queries so the layout is responsive on tablet,
  phone and small phone screens

## Responsive design

The site must look good at every screen width, with no
sideways scrolling. Every page has this line in the head,
which tells a phone to use its real width:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

The normal CSS rules are the desktop layout. At the bottom
of `css/style.css`, three media queries change the layout
when the screen gets smaller. A media query means "use
these rules only when the screen is this wide or smaller".
The skill and project grids use
`repeat(auto-fit, minmax(...))` on desktop, and each media
query simply overrides the number of columns, so the
layout is easy to predict and explain.

| Screen | Width | What changes |
| --- | --- | --- |
| Desktop | Wider than 900px | Skills and projects in many columns, full menu in the header |
| Tablet | 900px or smaller | Smaller hero and section padding, projects 2 in a row, skills 3 in a row |
| Phone | 640px or smaller | Menu button appears and opens a full-width menu, hero title smaller, hero buttons stack full width, skills 2 in a row, projects 1 in a row, filter buttons share the row, contact rows stack, form fields full width, footer lines stack |
| Small phone | 420px or smaller | Less side padding (16px), hero title smaller again, skill boxes and icons smaller (still 2 in a row), filter buttons 2 in a row |

Other responsive details:

- `.container` is fluid: `width: 100%` with
  `max-width: 1000px`, so it shrinks on small screens and
  stops growing on big screens.
- `* { box-sizing: border-box; }` means padding is counted
  inside the width, so boxes do not overflow.
- `img { max-width: 100%; height: auto; }` means a picture
  can never be wider than its box.
- Flexbox rows use `flex-wrap: wrap`, so items move to the
  next line instead of overflowing.
- Long words like `github.com/HaiQuazu` use
  `overflow-wrap: break-word`, so they break onto the next
  line instead of pushing the page sideways.
- Buttons and menu links are at least 44px tall on phones,
  so they are easy to tap with a finger.
- The Menu button uses `aria-expanded` in `js/main.js`, so
  screen readers know if the menu is open or closed.

### How to test the responsive layout

1. Open `index.html` in Chrome.
2. Press `F12` to open DevTools, then click the device
   toolbar icon (or press `Ctrl+Shift+M`).
3. Choose a phone size, for example 375px wide, then a
   tablet size like 768px, then go back to full width.
4. Or simply drag the browser window narrower and wider,
   and watch the columns change at 900px, 640px and 420px.
5. At every width, check there is no sideways scrollbar.
6. On a phone width, tap Menu to open and close the links,
   try the project filter buttons, and check the contact
   form fields fill the width.

## Accessibility details

- Keyboard focus: `:focus-visible` in `css/style.css`
  shows a thick outline when you Tab through links and
  buttons, so you can see where you are.
- Reduced motion: a
  `@media (prefers-reduced-motion: reduce)` query turns
  off smooth scrolling if the device asks for less
  movement.
- Labels use a darker grey (`#444444`) so small text is
  easier to read.

## What the JavaScript does

All the JavaScript is in `js/main.js`. Every page links
it in the head with
`<script src="js/main.js" defer></script>`, so the
browser reads the HTML first and then runs the file.
The main idea from my lesson: JavaScript decides the
state by adding or removing a class, and CSS decides
what that state looks like.

1. **Mobile menu** - on a phone, the Menu button opens
   and closes the links. It uses `querySelector`,
   `addEventListener("click", ...)` and
   `classList.toggle("open")`. The menu also closes when
   you tap a link, tap outside the menu, press the
   Escape key, or scroll the page. (DOM and Events lesson)
2. **Dark / light mode** - if your phone or computer is
   already set to dark, the site starts in dark mode
   (`window.matchMedia("(prefers-color-scheme: dark)")`).
   The Dark button in the menu toggles the class `dark`
   on `body`, and changes its own text with `textContent`. All dark colours are in
   `css/style.css` under `body.dark`. The icons keep
   their colours in both modes: the SVG files are
   transparent and the CSS gives icon images no
   background, so there is no white square behind them
   in dark mode. Only the black GitHub icon uses
   `filter: invert(1)` in dark mode, so it turns white
   and stays visible on the black card.
   (DOM and Events lesson)
3. **Project filter** - on the Home and Projects pages,
   the All / Web / Mobile buttons show only
   the projects in that group. It uses
   `querySelectorAll`, `forEach`, `getAttribute` for
   `data-filter` and `data-category`, an `if / else`,
   `===`, and `classList.add` / `classList.remove` with
   the class `hidden`. (Syntax + DOM and Events lessons)
4. **Contact form email** - sending the form does not
   reload the page. It uses a `submit` listener and
   `event.preventDefault()`, reads the name, email,
   subject and message, and prepares a `mailto:` link
   with `encodeURIComponent`. An "Open in email app"
   button appears; tapping it opens the visitor's own
   email app with the email ready to send to me. The
   thank-you message uses `textContent` and a template
   literal. (Syntax + DOM and Events lessons)
5. **Footer year** - JavaScript puts the current year
   in the footer with `new Date().getFullYear()`.

If JavaScript is turned off, the pages still work: the
menu links stay visible, and all projects are shown.

## Project pictures

Every project now uses a real picture - the five mobile
apps use 3-screen collages, and the portfolio website
uses a real screenshot of its home page. The phone
status bar (time, battery, signal and notification
icons) is cropped out of the app pictures, so only
the app UI shows. In the MomBiz picture, the money
total and the in-app email are blurred for privacy.
Project and icon pictures use `loading="lazy"`, so the
browser loads them only when they are near the screen.

## To replace a project picture later

Every project shows a picture above its title, on the
Home page and the Projects page. The pictures are in
`images/projects/`:

- `mombiz-collage-ui.jpg` - MomBiz (3 real app screens
  side by side in one picture, done).
  Code: https://github.com/HaiQuazu/MomBiz
- `habit-collage-light-ui.jpg` - Habit Tracker (3 real app
  screens side by side in one picture, done).
  Code: https://github.com/HaiQuazu/habit-tracker
- `shirtshop-collage-ui.jpg` - ShirtShop (3 real app
  screens side by side in one picture, done).
  No GitHub link yet - I have not pushed
  this project. EDIT: add the GitHub link in
  `index.html` and `projects.html` after pushing
  ShirtShop (search for `EDIT` in the ShirtShop
  project card).
- `salad-collage-caprese-ui.jpg` - Salad App (3 real app screens
  side by side in one picture, done).
  No GitHub link yet. EDIT: add the GitHub
  link in `index.html` and `projects.html` if pushed
  (search for `EDIT` in the Salad App project card).
- `edu-admin-collage-full-ui.jpg` - Edu Admin App (3 real app
  screens side by side in one picture, done).
  Code: https://github.com/EduManageTeam/edu_admin_app
- `portfolio-home.jpg` - Personal Portfolio Website
  (real screenshot of this website's home page, done)

To use your real screenshot instead:

1. Take a screenshot of your project.
2. Save it in `images/projects/` with the same file name
   as the picture it replaces. If your screenshot is a
   PNG or JPG, its name will end in `.png` or `.jpg`
   instead of `.svg` - that is fine.
3. If the file name changed, open `index.html` and
   `projects.html`, find that project card, and change
   the `src="images/projects/..."`
   to your new file name. Also change the `alt` text to
   describe your screenshot.
4. For a mobile app, one tall phone picture alone
   looks small in the wide picture area. A collage
   with 3 screens side by side looks better and
   fills the area - that is what the MomBiz, Habit
   Tracker, ShirtShop, Salad App and Edu Admin App
   cards use, with
   `class="project-picture"`. Wide pictures fill
   the whole picture area.

## Checklist

Done:

- [x] School and course: Royal University of Phnom
      Penh (RUPP), Front-End Web Development I
      (`about.html`)
- [x] Profile photo with white background:
      `images/profile.jpg`, shown on `index.html`
      and `about.html`
- [x] Gmail: haizin115@gmail.com
- [x] GitHub: github.com/HaiQuazu
- [x] Telegram: @luylyhai
- [x] Facebook: facebook.com/luylyhai115
- [x] LinkedIn shown;
      add it later when I make one
- [x] Learning Journey timeline on the Home page:
      2023 C++ first, HTML, CSS, JavaScript; 2024 Java,
      PHP; 2025 Flutter, Dart, Laravel; 2026 HTML, CSS,
      JavaScript, Flutter, Dart, Laravel, C#, and
      learning mobile Kotlin now

Still to do:

- [x] MomBiz project with 3-screen collage picture
      (`images/projects/mombiz-collage-ui.jpg`) and
      GitHub link
- [x] Habit Tracker project with 3-screen collage
      picture (`images/projects/habit-collage-light-ui.jpg`)
      and GitHub link
- [x] ShirtShop project with 3-screen collage
      picture (`images/projects/shirtshop-collage-ui.jpg`)
- [ ] Push ShirtShop to GitHub, then add its
      GitHub link to the ShirtShop card in
      `index.html` and `projects.html` (search
      for `EDIT` in that card)
- [x] Salad App project with 3-screen collage
      picture (`images/projects/salad-collage-caprese-ui.jpg`)
- [ ] Add the Salad App GitHub link to its card in
      `index.html` and `projects.html` if pushed
      (search for `EDIT` in that card)
- [x] Edu Admin App project with 3-screen collage
      picture (`images/projects/edu-admin-collage-full-ui.jpg`)
      and GitHub link
- [x] Personal Portfolio Website project with real
      home page screenshot
      (`images/projects/portfolio-home.jpg`)
- [ ] `index.html` - change the hero intro sentence
      to my own words (search for `EDIT` near it)
- [ ] Check the teacher's Google Form requirements
      with a correct form link, and check this site
      follows them. The contact form has no server;
      JavaScript prepares a `mailto:` email and shows
      an "Open in email app" button

Project pictures have a scroll zoom effect as they enter the screen.
