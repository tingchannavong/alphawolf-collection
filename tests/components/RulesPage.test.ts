import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import { within, getAllByRole, getByTestId } from '@testing-library/dom';
import '@testing-library/jest-dom/vitest'
import RulesPage from "../../src/pages/rules/[game].astro";

describe("Rules Page", () => {
    it("should render images that the manual has", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(RulesPage, {
      params: { game: "cockroach_poker" },
    });

    document.body.innerHTML = html;
    const carouselDiv = getByTestId(document.body, 'carousel-container') 
    const images = within(carouselDiv).getAllByRole('img');
    expect(images[0]).toHaveAttribute('src', "/manual-pics/cock1.png");
    expect(images[1]).toHaveAttribute('src', "/manual-pics/cock2.png");
  });

  it("should render interactive dots based on number of manual images", async () => {
  // assert that 2 dots exist when prep 2 cockcraoches
  const container = await AstroContainer.create();
    const html = await container.renderToString(RulesPage, {
      params: { game: "cockroach_poker" },
    });

    document.body.innerHTML = html;
    queryBy
    const carouselDiv = querByC(document.body, 'carousel-container') 
    const images = within(carouselDiv).getAllByRole('img');
    expect(images[0]).toHaveAttribute('src', "/manual-pics/cock1.png");
    expect(images[1]).toHaveAttribute('src', "/manual-pics/cock2.png");
  });

   // it("should change to next picture when swipe", async () => {

  // });

});