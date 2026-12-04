# Levare Digital — Agency Website

Marketing website for **Levare Digital**, an agency that builds AI voice agents for businesses: agents that answer every call, qualify leads and book appointments.

I adapted an open-source 3D portfolio template (credited below) into a full agency landing page. I rewrote the content, structure and branding for a voice-AI services business and wired up a working contact form.

![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat&logo=three.js&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat&logo=greensock&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)

---

## What I built

- **Rebranded the template as an agency site.** I replaced the developer-portfolio content with Levare Digital's positioning, services, "why choose us" section and outcome metrics.
- **Rewrote every section for a services business:** a hero with rotating value props ("Answer every call", "Book appointments"), feature cards, a services timeline, a results counter, a client logo showcase, testimonials and a contact section.
- **Hooked up a working contact form** with EmailJS, configured through environment variables so no keys are in the code.
- **Kept the interactive 3D and motion layer:** Three.js / React Three Fiber models, GSAP scroll animations and animated counters, all responsive across devices.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React + Vite |
| 3D | Three.js, React Three Fiber, Drei, postprocessing |
| Animation | GSAP, Lenis smooth scroll, react-countup |
| Styling | Tailwind CSS |
| Contact form | EmailJS |

## Run it locally

```bash
git clone https://github.com/Ashutosh-Bansal-04/Levare-Digital.git
cd Levare-Digital
npm install
```

Create a `.env` file in the project root:

```env
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

Then start the dev server:

```bash
npm run dev
```

## Project structure

```
src/
├── components/   # NavBar, buttons, glow cards, counters, 3D models
├── constants/    # All site copy and data (services, metrics, testimonials)
├── sections/     # Hero, FeatureCards, Experience, TechStack, Testimonials, Contact, Footer
└── App.jsx
```

## Credits

Built on the 3D portfolio template from the [JavaScript Mastery](https://www.youtube.com/@javascriptmastery) tutorial. The base layout and 3D setup come from that template; the agency content, structure and branding are mine.
