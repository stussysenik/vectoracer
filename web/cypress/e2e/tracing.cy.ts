describe("WASM tracing", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage();
    cy.waitForTrace();
  });

  it("SVG result appears with tab bar (Preview/SVG Code/Export)", () => {
    cy.get('[data-cy="tab-preview"]').should("be.visible");
    cy.get('[data-cy="tab-code"]').should("be.visible");
    cy.get('[data-cy="tab-export"]').should("be.visible");
  });

  it("stats show path count and file size", () => {
    cy.get('[data-cy="sidebar-stat-paths-value"]').should("be.visible");
    cy.get('[data-cy="sidebar-stat-size-value"]').should("be.visible");
  });

  it('"Export SVG" button appears', () => {
    cy.get('[data-cy="btn-export-svg"]').should("be.visible");
  });

  it('"Compare" button appears', () => {
    cy.get('[data-cy="btn-compare"]').should("be.visible");
  });
});
