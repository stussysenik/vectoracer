describe("Keyboard shortcuts", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.uploadImage();
    cy.waitForTrace();
  });

  it("Cmd+O opens file picker", () => {
    cy.get('[data-cy="file-input"]').then(($input) => {
      cy.spy($input[0], "click").as("fileInputClick");
    });
    cy.get("body").type("{meta}o");
    cy.get("@fileInputClick").should("have.been.calledOnce");
  });

  it("Space toggles comparison", () => {
    cy.get('[data-cy="label-before"]').should("not.exist");
    cy.get("body").type(" ");
    cy.get('[data-cy="label-before"]').should("be.visible");
    cy.get("body").type(" ");
    cy.get('[data-cy="label-before"]').should("not.exist");
  });

  it("Cmd+S triggers SVG export", () => {
    // Stub the download anchor
    cy.window().then((win) => {
      cy.stub(win.HTMLAnchorElement.prototype, "click").as("anchorClick");
    });
    cy.get("body").type("{meta}s");
    cy.get("@anchorClick").should("have.been.calledOnce");
  });

  it("Cmd+0 dispatches fit-to-view event", () => {
    cy.window().then((win) => {
      cy.spy(win, "dispatchEvent").as("dispatchSpy");
    });
    cy.get("body").type("{meta}0");
    cy.get("@dispatchSpy").should("have.been.called");
  });
});
