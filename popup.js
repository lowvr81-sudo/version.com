// =========================
// VERSION SYSTEM (REAL MODE)
// =========================

const CURRENT_VERSION = "4.0";
document.getElementById("versionText").innerText = CURRENT_VERSION;

// Hosted verion.json (HTTPS)
const VERSION_URL = "https://version.com/verion.json";

fetch(VERSION_URL)
  .then(r => r.json())
  .then(data => {
      const latest = data.latest;
      if (latest !== CURRENT_VERSION) {
          document.getElementById("updateWarning").style.display = "block";
          document.getElementById("updateBtn").style.display = "block";
          alert("⚠️ Your version is outdated. Please update to " + latest);
      }
  });

// Update button → fetch new file + close popup + open verion.html
document.getElementById("updateBtn").onclick = () => {
    fetch("https://version.com/download.zip")
      .then(response => {
          if (response.ok) {
              chrome.tabs.create({ url: "https://version.com/verion.html" });
              window.close();
          } else {
              alert("Update file not found.");
          }
      })
      .catch(() => alert("Error fetching update file."));
};
