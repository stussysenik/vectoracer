describe("Compare toggle", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage();
    cy.waitForTrace();
    // Close sidebar so Compare button isn't covered
    cy.get('[data-cy="sidebar-toggle"]').click();
  });

  it("Compare button toggles Before/After labels", () => {
    cy.get('[data-cy="label-before"]').should("not.exist");
    cy.get('[data-cy="label-after"]').should("not.exist");
    cy.get('[data-cy="btn-compare"]').click();
    cy.get('[data-cy="label-before"]').should("be.visible");
    cy.get('[data-cy="label-after"]').should("be.visible");
  });

  it("second click hides Before/After labels", () => {
    cy.get('[data-cy="btn-compare"]').click();
    cy.get('[data-cy="label-before"]').should("be.visible");
    cy.get('[data-cy="btn-compare"]').click();
    cy.get('[data-cy="label-before"]').should("not.exist");
    cy.get('[data-cy="label-after"]').should("not.exist");
  });

  it("active styling on Compare button when toggled", () => {
    cy.get('[data-cy="btn-compare"]').should("contain.text", "Compare");
    cy.get('[data-cy="btn-compare"]').click();
    cy.get('[data-cy="btn-compare"]').should("have.class", "bg-black");
    cy.get('[data-cy="btn-compare"]').click();
    cy.get('[data-cy="btn-compare"]').should("have.class", "bg-white");
  });
});
