# Web Hello World CI Demo

A small HTML, CSS, and JavaScript app with automated validation, functional tests, and security scanning in GitHub Actions.

## Run locally

Open `index.html` in a browser. Click **Click Me** to display the welcome message.

Run the JavaScript tests with Node.js 22 or newer:

```sh
node --test script.test.js
```

## CI and security checks

The workflow runs on pushes and pull requests targeting `master`, and can also be started manually from the Actions tab. It checks the HTML, CSS, and JavaScript, runs the functional tests, scans the repository with Trivy and Gitleaks, uploads the Trivy JSON report, and writes a pipeline summary.
