// Cypress E2E support file

// Ignore Next.js hydration mismatch errors (common with Google Fonts, browser extensions, etc.)
Cypress.on("uncaught:exception", (err) => {
  if (
    err.message.includes("Hydration failed") ||
    err.message.includes("Minified React error #418") ||
    err.message.includes("Minified React error #423") ||
    err.message.includes("hydrating") ||
    err.message.includes("server rendered HTML")
  ) {
    return false;
  }
});

// ── Custom Commands ──────────────────────────────────────────────────

/**
 * Upload an image fixture via the hidden file input and wait for the canvas to appear.
 */
Cypress.Commands.add("uploadImage", (fixturePath = "test-letter-A.png") => {
  cy.get('[data-cy="file-input"]').selectFile(`cypress/fixtures/${fixturePath}`, { force: true });
  cy.get("canvas", { timeout: 15000 }).should("exist");
});

/**
 * Wait for WASM tracing to finish — the tab bar renders only once an SVG result is ready.
 */
Cypress.Commands.add("waitForTrace", (timeout = 60000) => {
  cy.get('[data-cy="tab-preview"]', { timeout }).should("be.visible");
});

// ── Type Augmentation ────────────────────────────────────────────────

declare global {
  namespace Cypress {
    interface Chainable {
      uploadImage(fixturePath?: string): Chainable<void>;
      waitForTrace(timeout?: number): Chainable<void>;
    }
  }
}
