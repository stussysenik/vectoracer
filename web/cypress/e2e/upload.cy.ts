describe("Image upload", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("upload via file input triggers image load", () => {
    cy.uploadImage();
  });

  it("canvas element appears after upload", () => {
    cy.uploadImage();
    cy.get("canvas").should("be.visible");
  });

  it("sidebar becomes visible with controls after upload", () => {
    cy.uploadImage();
    cy.get('[data-cy="group-presets"]', { timeout: 5000 }).should("exist");
  });

  it("filename appears in top bar", () => {
    cy.uploadImage();
    cy.get('[data-cy="filename"]').should("contain.text", "test-letter-A.png");
  });

  it("clicking 'Upload your image' triggers the file input", () => {
    // Listen on document for click events targeting the file input
    let fileInputClicked = false;
    cy.document().then((doc) => {
      doc.addEventListener("click", (e) => {
        if ((e.target as HTMLElement).matches('[data-cy="file-input"]')) {
          fileInputClicked = true;
        }
      }, true);
    });
    cy.contains("button", "Upload your image").click();
    cy.wrap(null).should(() => {
      expect(fileInputClicked).to.be.true;
    });
  });

  it("clicking 'Open' triggers the file input after image load", () => {
    cy.uploadImage();
    // Spy on file input click
    cy.get('[data-cy="file-input"]').then(($input) => {
      cy.spy($input[0], "click").as("fileInputClick");
    });
    cy.get('[data-cy="btn-open"]').click();
    cy.get("@fileInputClick").should("have.been.calledOnce");
  });
});
