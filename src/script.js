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

const visitors = document.querySelector(".visitors");

async function showVisitors() {
  try {
    // Each browser counts once. After that it only reads the number.
    const counted = localStorage.getItem("counted");
    const response = await fetch("/api/visitors", { method: counted ? "GET" : "POST" });
    if (!response.ok) throw new Error(response.status);
    const { count } = await response.json();
    localStorage.setItem("counted", "1");

    const odometer = visitors.querySelector(".odometer");
    odometer.setAttribute("aria-label", count.toLocaleString("en-CA"));
    odometer.innerHTML = [...String(count).padStart(6, "0")]
      .map(() => '<span class="drum"><span>0\n1\n2\n3\n4\n5\n6\n7\n8\n9</span></span>')
      .join("");
    visitors.classList.add("on");
    odometer.offsetHeight;
    [...String(count).padStart(6, "0")].forEach((digit, i) => {
      odometer.children[i].firstChild.style.transform = `translateY(${-28 * digit}px)`;
    });
  } catch {
    visitors.remove();
  }
}

// Pages can load ahead of a click, so wait until this one is really opened.
if (document.prerendering) document.addEventListener("prerenderingchange", showVisitors, { once: true });
else showVisitors();
