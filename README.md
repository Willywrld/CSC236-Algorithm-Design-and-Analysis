# CSC 236 — Algorithm Design and Analysis (University of Ibadan)

A chapter-by-chapter exam companion built from the DLC course manual, with every past-paper question mapped to the chapter that answers it.

## What is in it

- **13 chapters** matching the 13 study sessions of the course manual: meaning and types of algorithms, problem-solving techniques, sorting I and II, searching, analysis of algorithms, Big-O, insertion-sort run time, analysing divide and conquer, growth of functions, substitution method, recursion trees, and the Master Theorem.
- **Past-paper questions** from the 2020/21, 2023/24 and 2024/25 papers, each one reproduced with its marks and given a full model answer on the chapter page it belongs to.
- **A one-page cheat sheet** with every definition, complexity table and formula to memorise.
- **A past-paper index** that shows which chapter answers which question.

## Structure

```
build.mjs                 static site builder (no dependencies)
serve.mjs                 local preview server
site/templates/layout.html  shared page shell
site/assets/              stylesheet and small script
site/content/             one HTML fragment per page
dist/                     generated output (git-ignored)
```

## Build and preview

```bash
node build.mjs      # writes dist/
node serve.mjs      # serves dist/ on http://localhost:3000
```

No packages are needed. Node 18 or newer.

## Editing

Add or change a page by editing its fragment in `site/content/`, then run `node build.mjs`. Page order, titles and the sidebar come from the `PAGES` list at the top of `build.mjs`.

Past-paper answers use this markup so they can be collapsed for self-testing:

```html
<article class="qa" id="pp21-q1ai">
  <p class="qa-meta"><span class="tag paper">2020/21 · Q1(a)(i)</span><span class="tag marks">2 marks</span></p>
  <h3 class="qa-q">Question text.</h3>
  <details class="qa-answer" open>
    <summary>Model answer</summary>
    <div class="answer">…</div>
  </details>
</article>
```

The `id` is what `site/content/past-papers.html` links to, so keep the two in step.
