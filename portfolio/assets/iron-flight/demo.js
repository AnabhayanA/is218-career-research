const demoStatus = document.getElementById("iron-demo-status");

for (const control of document.querySelectorAll("[data-copy-demo]")) {
  control.addEventListener("click", async () => {
    const credential = document.getElementById(control.dataset.copyDemo).textContent;
    try {
      await navigator.clipboard.writeText(credential);
      demoStatus.textContent = "Copied.";
    } catch {
      demoStatus.textContent = "Clipboard unavailable. Select the credential text to copy it.";
    }
  });
}
