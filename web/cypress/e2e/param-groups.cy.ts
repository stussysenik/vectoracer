describe("Parameter groups collapse/expand", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage();
    cy.get('[data-cy="group-presets"]', { timeout: 15000 }).should("exist");
  });

  it("Presets group collapse/expand", () => {
    cy.contains("button", "B&W").should("be.visible");
    cy.get('[data-cy="group-toggle-presets"]').click();
    cy.contains("button", "B&W").should("not.exist");
    cy.get('[data-cy="group-toggle-presets"]').click();
    cy.contains("button", "B&W").should("be.visible");
  });

  it("Color group collapse/expand", () => {
    cy.get('[data-cy="slider-number-precision"]').should("be.visible");
    cy.get('[data-cy="group-toggle-color"]').click();
    cy.get('[data-cy="slider-number-precision"]').should("not.exist");
    cy.get('[data-cy="group-toggle-color"]').click();
    cy.get('[data-cy="slider-number-precision"]').should("be.visible");
  });

  it("Filtering group collapse/expand", () => {
    cy.get('[data-cy="slider-number-speckle"]').should("be.visible");
    cy.get('[data-cy="group-toggle-filtering"]').click();
    cy.get('[data-cy="slider-number-speckle"]').should("not.exist");
    cy.get('[data-cy="group-toggle-filtering"]').click();
    cy.get('[data-cy="slider-number-speckle"]').should("be.visible");
  });

  it("Curves group collapse/expand", () => {
    cy.get('[data-cy="slider-number-corner"]').should("be.visible");
    cy.get('[data-cy="group-toggle-curves"]').click();
    cy.get('[data-cy="slider-number-corner"]').should("not.exist");
    cy.get('[data-cy="group-toggle-curves"]').click();
    cy.get('[data-cy="slider-number-corner"]').should("be.visible");
  });

  it("Hierarchy group closed by default, opens to show Stacked/Cutout", () => {
    cy.contains("button", "Stacked").should("not.exist");
    cy.get('[data-cy="group-toggle-hierarchy"]').click();
    cy.contains("button", "Stacked").should("be.visible");
    cy.contains("button", "Cutout").should("be.visible");
  });
});
