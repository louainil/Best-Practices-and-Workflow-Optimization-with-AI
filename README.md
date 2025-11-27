# Pricing Card Fix & Reusable Component

Files created:
- `before_pricing-broken.html` — the original broken snippet you provided (saved for comparison).
- `after_pricing-fixed.html` — corrected, accessible, and responsive single-file pricing card.
- `components_pricing-card.js` — reusable Web Component (custom element `<pricing-card>`).
- `after_pricing-component.html` — demo page showing how to use the component.

How to test locally (Windows):
1. Open the fixed page: double-click `after_pricing-fixed.html` or open it in your browser.
2. Open the component demo: double-click `after_pricing-component.html` or open it in your browser.
   - The demo listens for a `start-trial` event and will show an `alert` when you click the action button.

Notes about the fixes and improvements:
- Fixed typos in the original CSS (`box-shdow` -> `box-shadow`) and the unclosed `<h2>` tag.
- Made layout responsive (`max-width` + width:100%) and added border-radius and improved box-shadow.
- Improved button accessibility: `type="button"`, keyboard focus outline, and `aria-label` on the fixed page.
- Created a `pricing-card` web component that supports:
  - `title`, `price`, `features` (comma-separated), and `button-text` attributes.
  - Declarative `<li>` children fallback if `features` attribute isn't provided.
  - Emits a `start-trial` CustomEvent with `{ title, price }` in `event.detail`.
- The component uses Shadow DOM and `part` attributes for styling hooks.

AI prompt used (copied from your request):

```
You’ve received a broken web component: a pricing card layout with layout issues and unresponsive buttons. Your task is to fix, refactor, and prepare it for reuse using AI.

Instructions
Copy this broken snippet into Cursor:


<!DOCTYPE html>
<html>
<head>
<style>
.pricing {
width: 300px;
margin: auto;
background-color: #fff;
box-shdow: 0 0 10px #ccc;
padding: 10px;
text-align: left;
}

.title {
font-size: 22px;
font-weight: bold;
}

.price {
font-size: 18px;
color: green;
}

.features {
list-style: none;
padding-left: 0;
}

.features li {
padding: 4px;
border-bottom: 1px solid #eee;
}

.btn {
background: blue;
color: white;
padding: 10px 20px;
border: none;
margin-top: 10px;
}

.btn:hover {
background: darkblue;
}
</style>
</head>
<body>

<div class="pricing">
<h2 class="title">Basic Plan<h2>
<p class="price">$9.99 /month</p>

<ul class="features">
<li>1 GB Storage</li>
<li>Basic Support</li>
<li>All Core Features</li>
</ul>

<button class="btn">Start Trial</button>
</div>

</body>
</html>


Use Cursor AI chat to identify and fix layout bugs.

Refactor it into a reusable component (e.g., Card(title, price, features)).

Paste the updated code into a new file and test it.

Submit before and after code, and your AI prompt used.

How We'll Evaluate

Your checkpoint will be evaluated based on these criteria, each rated from 0 to 5.

Checkpoint Assessment

Your Tech Skills
Quality of Work
Problem-Solving Skills

give me all files
```

---

If you want, I can:
- Run a quick local HTTP server (PowerShell command) so you can test module import behavior in browsers that block `file://` module imports.
- Add TypeScript typings, tests, or a bundler-friendly entry.

Tell me which next step you prefer.
