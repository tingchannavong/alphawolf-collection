import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import ManualCard from "../../src/components/manual-card.astro";
import { getByRole } from '@testing-library/dom';
import '@testing-library/jest-dom/vitest'

describe("Manual Card", () => {
  it("should render the manual image", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ManualCard, {
      props: { img: "/cock1.png" },
    });
    document.body.innerHTML = html;
    const img = getByRole(document.body, 'img');
    expect(img).toHaveAttribute('src', "/cock1.png");
  });
});