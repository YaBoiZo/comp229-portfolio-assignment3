describe("Portfolio visitor journey", () => {
  const demoMode = Cypress.expose("demo") === true;

  it("opens projects and education and verifies the live database results", () => {
    cy.intercept("GET", "**/backend-api/projects").as("projects");
    cy.intercept("GET", "**/backend-api/qualifications").as("education");

    cy.visit("/");
    cy.get("main h1").should("contain.text", "Building useful digital experiences");
    if (demoMode) cy.screenshot("01-home", { capture: "runner" });

    cy.get("main").contains("a", "View projects").click();
    cy.wait("@projects").then(({ response }) => {
      expect(response.statusCode).to.equal(200);
      expect(response.body).to.be.an("array").and.not.be.empty;
      cy.get(".project-card h2").first().should("have.text", response.body[0].title);
    });
    if (demoMode) cy.screenshot("02-projects", { capture: "runner" });

    cy.get('nav[aria-label="Primary navigation"]').contains("a", "Education").click();
    cy.wait("@education").then(({ response }) => {
      expect(response.statusCode).to.equal(200);
      expect(response.body).to.be.an("array").and.not.be.empty;
      cy.get(".timeline h2").first().should("have.text", response.body[0].title);
    });
    cy.screenshot("03-education-result", { capture: "runner" });
  });

  const target = new URL(Cypress.config("baseUrl"));
  const localTestSite = ["localhost", "127.0.0.1"].includes(target.hostname) &&
    target.port === "4174";
  if (localTestSite && Cypress.expose("localWrites") === true) {
    it("saves a contact through the UI in the isolated test database", () => {
      cy.intercept("POST", "**/backend-api/contacts").as("contact");
      cy.visit("/contact");
      cy.contains("button", "Send message").click();
      cy.get("input[required]").first().should("match", ":invalid");

      cy.get("input[autocomplete=given-name]").type("Portfolio");
      cy.get("input[autocomplete=family-name]").type("Test");
      cy.get('input[type="email"]').type("portfolio@example.com");
      cy.get("textarea[required]").type("Automated Cypress contact form check.");
      cy.contains("button", "Send message").click();

      cy.wait("@contact").its("response.statusCode").should("equal", 201);
      cy.contains("Your message has been saved").should("be.visible");
      cy.get('input[type="email"]').should("have.value", "");
      cy.screenshot("04-contact-saved", { capture: "runner" });
    });
  }
});
