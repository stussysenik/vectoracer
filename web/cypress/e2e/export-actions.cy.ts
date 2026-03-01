describe("Export actions", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage();
    cy.waitForTrace();
  });

  it("Copy button writes SVG to clipboard", () => {
    cy.get('[data-cy="tab-code"]').click();
    // Stub clipboard API
    cy.window().then((win) => {
      cy.stub(win.navigator.clipboard, "writeText").as("clipboardWrite").resolves();
    });
    cy.get('[data-cy="btn-copy"]').click();
    cy.get("@clipboardWrite").should("have.been.calledOnce");
    cy.get("@clipboardWrite").its("firstCall.args.0").should("contain", "<svg");
  });

  it("SVG download triggers anchor click", () => {
    cy.get('[data-cy="tab-export"]').click();
    // Stub the anchor click used by downloadSvg
    cy.window().then((win) => {
      cy.stub(win.HTMLAnchorElement.prototype, "click").as("anchorClick");
    });
    cy.get('[data-cy="btn-download-svg"]').click();
    cy.get("@anchorClick").should("have.been.calledOnce");
  });

  it("PNG download triggers anchor click", () => {
    cy.get('[data-cy="tab-export"]').click();
    cy.window().then((win) => {
      cy.stub(win.HTMLAnchorElement.prototype, "click").as("anchorClick");
    });
    cy.get('[data-cy="btn-download-png"]').click();
    // PNG uses canvas toBlob which is async — give it a moment
    cy.get("@anchorClick", { timeout: 5000 }).should("have.been.calledOnce");
  });

  it("Export tab shows Dimensions, Paths, Size stats", () => {
    cy.get('[data-cy="tab-export"]').click();
    cy.get('[data-cy="stat-dimensions"]').should("be.visible").and("not.be.empty");
    cy.get('[data-cy="stat-paths"]').should("be.visible").and("not.be.empty");
    cy.get('[data-cy="stat-size"]').should("be.visible").and("not.be.empty");
  });
});
