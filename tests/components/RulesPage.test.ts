import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import { getAllByRole } from '@testing-library/dom';
import '@testing-library/jest-dom/vitest'
import RulesPage from "../../src/pages/rules/[game].astro";

describe("Rules Page", () => {
    it("should render images that the manual has", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(RulesPage, {
      params: { game: "chess" },
      props: { manuals: ["/cock1.png", "/cock2.png"] },
    });
    document.body.innerHTML = html;
    // images grab all images, need to focus to certain dives
    const images = getAllByRole(document.body, 'img');
    expect(images[0]).toHaveAttribute('src', "/cock1.png");
    expect(images[1]).toHaveAttribute('src', "/cock2.png");
  });

  //     it("should render interactive dots based on number of manual images", async () => {
  
  // });

});