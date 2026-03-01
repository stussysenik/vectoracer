describe("Output tabs", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage();
    cy.waitForTrace();
  });

  it("Preview tab shows canvas", () => {
    cy.get('[data-cy="tab-preview"]').click({ force: true });
    cy.get("canvas").should("exist");
  });

  it("SVG Code tab shows code with Copy button", () => {
    cy.get('[data-cy="tab-code"]').click({ force: true });
    cy.get("pre").should("be.visible");
    cy.get('[data-cy="btn-copy"]').should("be.visible");
  });

  it("Export tab shows download buttons and dimensions", () => {
    cy.get('[data-cy="tab-export"]').click({ force: true });
    cy.get('[data-cy="stat-dimensions"]').should("be.visible");
    cy.get('[data-cy="btn-download-svg"]').should("be.visible");
    cy.get('[data-cy="btn-download-png"]').should("be.visible");
  });
});
