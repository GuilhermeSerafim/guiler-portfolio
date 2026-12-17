// From the local portfolio, run playwright-cli run-code --filename tests/browser/project-decisions.js
async function checkProjectDecisions(page) {
  const origin = new URL(page.url()).origin;
  for (const width of [390, 320, 620, 621, 1440]) {
    for (const en of [false, true]) {
      const height = width === 1440 ? 960 : 844;
      const path = en ? "/en/#projetos" : "/#projetos";
      const check = (condition, message) => {
        if (!condition) throw new Error(`${path} at ${width}px: ${message}`);
      };
      const context = await page.context().browser().newContext({
        viewport: { width, height },
        reducedMotion: "reduce",
      });
      try {
        const tab = await context.newPage();
        const grid = tab.locator("#projetos");
        const first = grid.locator(".project-georisk");
        const decisions = grid.locator(".project-description > .project-decision");
        await tab.goto(origin + path);
        await grid.waitFor();
        await tab.evaluate(() => document.fonts.ready.then(() => undefined));
        await tab.waitForFunction(() => {
          const r = document.getElementById("work-title").getBoundingClientRect();
          return r.top >= 0 && r.bottom <= innerHeight;
        });
        check(await decisions.count() === 5, "five decisions");
        const answer = first.locator(".project-decision");
        check(await answer.innerText() === (en
          ? "Python rules calculate the indicator. AI explains the result."
          : "Regras em Python calculam o indicador. A IA explica o resultado."), "OrbTalus answer");
        check(await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "page width");
        if (width <= 390) {
          const box = await answer.boundingBox();
          check(box && box.y >= 0 && box.y + box.height <= height - 12, "answer fully visible on arrival");
        }
        check(await answer.evaluate(el => {
          const style = getComputedStyle(el);
          const paragraph = el.parentElement.getBoundingClientRect();
          return parseFloat(style.fontSize) >= 16 && Math.abs(el.getBoundingClientRect().left - paragraph.left) < 1;
        }), "decision starts on its own line at a readable size");

        await grid.getByRole("button", { name: en ? "Applied AI" : "IA aplicada", exact: true }).click();
        await grid.locator(".project-card").nth(2).waitFor({ state: "detached" });
        check(await decisions.count() === 2, "AI filter");
        check(await grid.locator(".project-seven-tools .project-decision").isVisible(), "SEVEN Tools");
        const trigger = first.locator(".project-details");
        await trigger.focus();
        await tab.keyboard.press("Enter");
        const dialog = tab.getByRole("dialog");
        await dialog.waitFor();
        check((await dialog.innerText()).includes("5 km"), "data limits");
        await tab.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        check(await trigger.evaluate(el => el === document.activeElement), "restored focus");
        check(await decisions.count() === 2, "filter retained");

        await grid.getByRole("button", { name: "Landing page", exact: true }).click();
        await grid.locator(".project-card").nth(1).waitFor({ state: "detached" });
        check(await decisions.count() === 1, "single result");
        check((await grid.locator(".project-mesa .project-decision").innerText())
          .includes(en ? "mobile" : "celular"), "Mesa decision");
      } finally {
        await context.close();
      }
    }
  }
  return "PASS 10 journeys";
}
