const test = require("node:test");
const assert = require("node:assert/strict");
const { getMessage, showMessage, add } = require("./script.js");

test("returns the welcome message", () => {
    assert.equal(getMessage(), "Welcome to DevOps CI!");
});

test("returns a non-empty welcome message", () => {
    assert.ok(getMessage().length > 0);
});

test("adds positive numbers", () => {
    assert.equal(add(10, 20), 30);
});

test("adds a negative number", () => {
    assert.equal(add(10, -5), 5);
});

test("shows the welcome message in the page", () => {
    const element = { textContent: "" };
    global.document = { getElementById: () => element };
    try {
        showMessage();
        assert.equal(element.textContent, getMessage());
    } finally {
        delete global.document;
    }
});
