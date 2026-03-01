describe("Landing page", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it('renders "vectoracer" heading', () => {
    cy.contains("h1", "vectoracer").should("be.visible");
  });

  it('shows "Upload your image" drop zone', () => {
    cy.contains("Upload your image").should("be.visible");
  });

  it('shows "Open" button', () => {
    cy.contains("button", "Open").should("be.visible");
  });

  it('does not show "Export SVG" button initially', () => {
    cy.contains("button", "Export SVG").should("not.exist");
  });
});
