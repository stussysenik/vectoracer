describe("Slider inputs", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage();
    cy.get('[data-cy="group-presets"]', { timeout: 15000 }).should("exist");
  });

  it("Speckle number input updates value", () => {
    cy.get('[data-cy="slider-number-speckle"]').type("{selectall}10");
    cy.get('[data-cy="slider-number-speckle"]').should("have.value", "10");
    cy.get('[data-cy="slider-range-speckle"]').should("have.value", "10");
  });

  it("Precision number input updates value", () => {
    cy.get('[data-cy="slider-number-precision"]').type("{selectall}5");
    cy.get('[data-cy="slider-number-precision"]').should("have.value", "5");
    cy.get('[data-cy="slider-range-precision"]').should("have.value", "5");
  });

  it("Layer diff number input updates value", () => {
    cy.get('[data-cy="slider-number-layer-diff"]').type("{selectall}32");
    cy.get('[data-cy="slider-number-layer-diff"]').should("have.value", "32");
    cy.get('[data-cy="slider-range-layer-diff"]').should("have.value", "32");
  });

  it("Corner number input updates value", () => {
    cy.get('[data-cy="slider-number-corner"]').type("{selectall}90");
    cy.get('[data-cy="slider-number-corner"]').should("have.value", "90");
    cy.get('[data-cy="slider-range-corner"]').should("have.value", "90");
  });

  it("Out-of-range value is rejected (max boundary)", () => {
    // Speckle max is 32 — typing 99 should be rejected by the onChange handler
    cy.get('[data-cy="slider-number-speckle"]').type("{selectall}99");
    cy.get('[data-cy="slider-range-speckle"]').invoke("val").then((val) => {
      expect(Number(val)).to.be.at.most(32);
    });
  });
});
