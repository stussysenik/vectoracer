describe("Jitter check — interaction-heavy test for video evidence", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage("test-letter-A.png");
    cy.waitForTrace();
  });

  it("rapidly toggle sidebar open/closed 3 times", () => {
    cy.get('[data-cy="group-presets"]').should("be.visible");

    for (let i = 0; i < 3; i++) {
      cy.get('[data-cy="sidebar-toggle"]').click();
      cy.get('[data-cy="sidebar-toggle"]').should("be.visible");
      cy.get('[data-cy="sidebar-toggle"]').click();
      cy.get('[data-cy="group-presets"]').should("be.visible");
    }
  });

  it("cycle through all presets and stats persist", () => {
    // Stats exist after initial trace
    cy.get('[data-cy="sidebar-stat-paths-value"]').should("exist");

    const presets = ["B&W", "Poster", "Photo"];
    for (const preset of presets) {
      cy.contains("button", preset).click();
      // Stats element should remain in DOM (SVG is not nulled during re-trace)
      // Use scrollIntoView + exist since sidebar may scroll
      cy.get('[data-cy="sidebar-stat-paths-value"]', { timeout: 30000 })
        .scrollIntoView()
        .should("exist");
    }
  });

  it("adjust a slider and verify re-trace", () => {
    cy.get('[data-cy="sidebar-stat-paths-value"]')
      .scrollIntoView()
      .invoke("text")
      .then((initialPaths) => {
        cy.get('[data-cy="slider-number-speckle"]').type("{selectall}20");
        cy.get('[data-cy="sidebar-stat-paths-value"]', { timeout: 30000 })
          .scrollIntoView()
          .should("not.have.text", initialPaths);
      });
  });

  it("zoom in, zoom out, fit — percentage changes smoothly", () => {
    cy.get('[data-cy="zoom-percent"]').invoke("text").then((initial) => {
      cy.get('[data-cy="zoom-in"]').click();
      cy.get('[data-cy="zoom-percent"]').invoke("text").should("not.eq", initial);

      cy.get('[data-cy="zoom-out"]').click();
      cy.get('[data-cy="zoom-fit"]').click();
      cy.get('[data-cy="zoom-percent"]').should("contain", "%");
    });
  });

  it("file picker opens for loading another image", () => {
    cy.get('[data-cy="file-input"]').selectFile("cypress/fixtures/test-complex.png", { force: true });
    cy.get("canvas", { timeout: 30000 }).should("exist");
    cy.get('[data-cy="filename"]', { timeout: 10000 }).should("contain.text", "test-complex.png");
  });
});
