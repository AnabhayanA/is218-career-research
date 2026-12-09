const demoStatus = document.getElementById("iron-demo-status");
let lastCopied;

for (const control of document.querySelectorAll("[data-copy-demo]")) {
  control.addEventListener("click", async () => {
    const credential = document.getElementById(control.dataset.copyDemo).textContent;
    try {
      await navigator.clipboard.writeText(credential);
      if (lastCopied) lastCopied.textContent = "Copy";
      control.textContent = "Copied";
      lastCopied = control;
      demoStatus.textContent = control.getAttribute("aria-label").replace("Copy ", "") + " copied.";
    } catch {
      demoStatus.textContent = "Clipboard unavailable. Select the credential text to copy it.";
    }
  });
}
