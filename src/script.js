for (const button of document.querySelectorAll("[data-copy]")) {
  button.hidden = false;
  let timer;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Failed";
    }
    clearTimeout(timer);
    timer = setTimeout(() => (button.textContent = "Copy"), 2000);
  };
}

// The counter sits at 0999999 and rolls over once it's on screen. Once per visit, so it doesn't repeat on every page.
const odometer = document.querySelector(".odometer");
if (!sessionStorage.getItem("counted")) {
  odometer.classList.add("waiting");
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    setTimeout(() => {
      odometer.classList.remove("waiting");
      sessionStorage.setItem("counted", "1");
    }, 1200);
  }, { threshold: 1 }).observe(odometer);
}
