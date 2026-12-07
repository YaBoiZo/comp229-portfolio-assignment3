import assert from "node:assert/strict";
import test from "node:test";
import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PageIntro } from "../components/page-intro.js";

function renderIntro(props: ComponentProps<typeof PageIntro>) {
  return renderToStaticMarkup(createElement(PageIntro, props));
}

test("PageIntro renders the supplied title as the page's only primary heading", () => {
  const markup = renderIntro({
    eyebrow: "Portfolio",
    title: "Projects",
    description: "Explore my recent work.",
  });

  assert.deepEqual(markup.match(/<h1\b[^>]*>.*?<\/h1>/g), ["<h1>Projects</h1>"]);
});

test("PageIntro renders the eyebrow and description as separate paragraphs", () => {
  const markup = renderIntro({
    eyebrow: "Get in touch",
    title: "Contact",
    description: "Send me a message.",
  });

  assert.match(markup, /<p\b[^>]*>Get in touch<\/p>/);
  assert.match(markup, /<p\b[^>]*>Send me a message\.<\/p>/);
});

test("PageIntro displays ampersands and angle brackets as text", () => {
  const markup = renderIntro({
    eyebrow: "Portfolio",
    title: "Research & development",
    description: "Ratings < 5 get reviewed.",
  });

  assert.match(markup, /<h1>Research &amp; development<\/h1>/);
  assert.match(markup, /Ratings &lt; 5 get reviewed\./);
});
