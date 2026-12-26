

import React, { useState } from "react";
import "./App.css";

function App() {
  const [html, setHtml] = useState("");
  const [result, setResult] = useState("");
  const [fileName, setFileName] = useState("");

  const handleFileUpload = (event) => {
    const file = event.target.files[0];

    if (file && file.name.endsWith(".html")) {
      const reader = new FileReader();

      reader.onload = (e) => {
        setHtml(e.target.result);
        setFileName(file.name);
        setResult("");
      };

      reader.readAsText(file);
    } else {
      alert("Please upload a valid HTML file!");
    }
  };

  const validateHTML = () => {
    if (!html.trim()) {
      setResult("Please upload or enter HTML code.");
      return;
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    const errors = [];

    // Check for parser errors
    const parserErrors = doc.getElementsByTagName("parsererror");

    if (parserErrors.length > 0) {
      errors.push("HTML parsing error found.");
    }

    // Check missing title
    if (!doc.title.trim()) {
      errors.push("Missing title tag.");
    }

    // Check missing HTML structure
    if (!doc.documentElement) {
      errors.push("Missing HTML document structure.");
    }

    // Check images without alt attributes
    const images = doc.querySelectorAll("img");

    images.forEach((img, index) => {
      if (!img.hasAttribute("alt")) {
        errors.push(`Image ${index + 1} is missing alt attribute.`);
      }
    });

    if (errors.length === 0) {
      setResult("VALID: No basic HTML validation issues found.");
    } else {
      setResult(errors.join("\n"));
    }
  };

  return (
    <div className="container">
      <h1>HTML Validator</h1>

      <p>Upload your HTML file to validate it.</p>

      <input
        type="file"
        accept=".html,.htm,text/html"
        onChange={handleFileUpload}
      />

      {fileName && <p>Selected File: {fileName}</p>}

      <textarea
        placeholder="Enter your HTML code here..."
        value={html}
        onChange={(e) => setHtml(e.target.value)}
      />

      <button onClick={validateHTML}>
        Validate HTML
      </button>

      {result && (
        <pre className="result">
          {result}
        </pre>
      )}
    </div>
  );
}

export default App;










