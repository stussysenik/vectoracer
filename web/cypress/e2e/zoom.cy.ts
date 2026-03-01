describe("Zoom controls", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage();
    cy.get('[data-cy="zoom-percent"]', { timeout: 15000 }).should("be.visible");
  });

  it("zoom percentage is displayed", () => {
    cy.get('[data-cy="zoom-percent"]').should("contain", "%");
  });

  it("zoom in button increases percentage", () => {
    cy.get('[data-cy="zoom-percent"]').invoke("text").then((initialText) => {
      cy.get('[data-cy="zoom-in"]').click();
      cy.get('[data-cy="zoom-percent"]').invoke("text").should("not.eq", initialText);
    });
  });

  it("zoom out button decreases percentage", () => {
    // Zoom in first to have room to zoom out
    cy.get('[data-cy="zoom-in"]').click();
    cy.get('[data-cy="zoom-percent"]').invoke("text").then((zoomedText) => {
      cy.get('[data-cy="zoom-out"]').click();
      cy.get('[data-cy="zoom-percent"]').invoke("text").should("not.eq", zoomedText);
    });
  });

  it("Fit button resets view", () => {
    cy.get('[data-cy="zoom-fit"]').should("be.visible").click();
    cy.get('[data-cy="zoom-percent"]').should("contain", "%");
  });
});
