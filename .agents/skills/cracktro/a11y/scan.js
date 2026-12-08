// Playwright CLI run-code function. Open the deck's regular presentation page first.
async (page) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => Boolean(window.CracktroDeck?.deck()), undefined, { timeout: 10000 });
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });

  const states = [];
  const scan = async (state) => {
    const result = await page.evaluate(async () => {
      const tags = ["wcag2a", "wcag2aa", "wcag2aaa", "wcag21a", "wcag21aa", "wcag21aaa", "wcag22aa", "wcag22aaa"];
      const { violations, incomplete } = await window.axe.run({
        runOnly: { type: "tag", values: tags },
        resultTypes: ["violations", "incomplete"],
      });
      const summarize = rules => rules.map(({ id, impact, tags, nodes }) => ({
        id,
        impact,
        criteria: tags.filter(tag => /^wcag\d{3}$/.test(tag)),
        nodes: nodes.length,
        examples: nodes.slice(0, 2).map(({ target, failureSummary }) => ({ target, failureSummary })),
      }));
      return { violations: summarize(violations), incomplete: summarize(incomplete) };
    });
    states.push({ state, ...result });
  };

  const slides = await page.evaluate(() => {
    const deck = window.CracktroDeck.deck();
    deck.motion(false);
    return deck.list().map(({ id }) => id);
  });
  for (const [index, id] of slides.entries()) {
    await page.evaluate(index => window.CracktroDeck.deck().go(index), index);
    await page.waitForFunction(
      index => {
        const deck = window.CracktroDeck.deck();
        return deck.current() === index && deck.slides[index].el.classList.contains("active") &&
          !document.querySelector(".slide.leaving");
      },
      index,
      { timeout: 5000 },
    );
    await scan(`slide:${id}`);
  }

  for (const [state, buttonName, dialogName] of [
    ["search", "Search slides (/)", "Search slides"],
    ["slide-map", "Slide map (G)", "Slide map"],
    ["share", "Share a link (S)", "Share a link"],
  ]) {
    await page.getByRole("button", { name: buttonName, exact: true }).click({ timeout: 5000 });
    const panel = page.getByRole("dialog", { name: dialogName, exact: true });
    await panel.waitFor({ timeout: 5000 });
    await scan(state);
    await panel.evaluate(element => element.close());
  }

  return { axe: await page.evaluate(() => window.axe.version), states };
}
