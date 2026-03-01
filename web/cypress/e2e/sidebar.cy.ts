describe("Sidebar controls", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage();
    cy.get('[data-cy="group-presets"]', { timeout: 15000 }).should("exist");
  });

  it("preset buttons (B&W, Poster, Photo) are clickable", () => {
    cy.contains("button", "B&W").should("be.visible").click();
    cy.contains("button", "Poster").should("be.visible").click();
    cy.contains("button", "Photo").should("be.visible").click();
  });

  it("mode toggle switches between None/Polygon/Spline", () => {
    cy.contains("button", "None").should("be.visible");
    cy.contains("button", "Polygon").should("be.visible").click();
    cy.contains("button", "Spline").should("be.visible").click();
  });

  it("sliders are adjustable via number input", () => {
    cy.get('[data-cy="slider-number-speckle"]').should("exist");
    cy.get('[data-cy="slider-number-speckle"]').type("{selectall}10");
    cy.get('[data-cy="slider-number-speckle"]').should("have.value", "10");
  });

  it("sidebar can be toggled open/closed", () => {
    cy.get('[data-cy="group-presets"]').should("be.visible");
    cy.get('[data-cy="sidebar-toggle"]').click();
    cy.get('[data-cy="sidebar-toggle"]').should("be.visible");
    cy.get('[data-cy="sidebar-toggle"]').click();
    cy.get('[data-cy="group-presets"]').should("be.visible");
  });

  it("Hierarchy section is collapsed by default", () => {
    cy.get('[data-cy="group-hierarchy"]').should("exist");
    cy.contains("Stacked").should("not.exist");
  });

  it("Hierarchy section expands to show Stacked/Cutout", () => {
    cy.get('[data-cy="group-toggle-hierarchy"]').click();
    cy.contains("button", "Stacked").should("be.visible");
    cy.contains("button", "Cutout").should("be.visible");
  });
});
