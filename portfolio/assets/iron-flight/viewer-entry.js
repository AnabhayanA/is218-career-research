
const loadButton = document.querySelector("#load-armor");
const status = document.querySelector("#armor-status");

loadButton.hidden = false;
loadButton.addEventListener("click", async () => {
  loadButton.disabled = true;
  status.textContent = "Loading the Blender export.";
  try {
    const { showArmor } = await import("./viewer.js");
    await showArmor();
    loadButton.hidden = true;
    status.textContent = "3D model ready. Use the controls to rotate or zoom.";
    document.querySelector("#armor-controls button").focus();
  } catch (error) {
    console.error("Iron Flight model preview", error);
    status.textContent = "The 3D preview could not load. The render and GLB download are available.";
    loadButton.disabled = false;
  }
});
