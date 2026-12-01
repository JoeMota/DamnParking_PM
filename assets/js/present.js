/* Figma-style presenter for the Sprint 5 phone flow. */
(function () {
  const FLOWS = {
    journey: {
      name: "Full journey",
      frames: ["login", "signup", "map", "lot", "share"],
    },
    find: {
      name: "Find a space",
      frames: ["login", "signup", "map", "lot"],
    },
    share: {
      name: "Pass it on",
      frames: ["lot", "share"],
    },
  };

  const FRAMES = {
    login: {
      src: "/assets/img/sprint5/screen-01-login.png",
      title: "Log in",
      alt: "Log in. Username and password.",
    },
    signup: {
      src: "/assets/img/sprint5/screen-02-signup.png",
      title: "Sign up",
      alt: "Create an account. Email, username, and password.",
    },
    map: {
      src: "/assets/img/sprint5/screen-03-map.png",
      title: "Find a space",
      alt: "UTEP map. Mike Loya, 4 open.",
    },
    lot: {
      src: "/assets/img/sprint5/screen-04-lot.png",
      title: "See the lot",
      alt: "Lot camera, marked as an illustration.",
    },
    share: {
      src: "/assets/img/sprint5/screen-05-share.png",
      title: "Pass it on",
      alt: "Share an open stall. Lot and space number.",
    },
  };

  const openers = document.querySelectorAll("[data-present]");
  if (!openers.length) return;

  const root = document.createElement("div");
  root.className = "presenter";
  root.hidden = true;
  root.innerHTML = `
    <div class="presenter-top">
      <p class="presenter-flow" id="presenter-flow">Full journey</p>
      <button type="button" class="presenter-close" id="presenter-close">Close</button>
    </div>
    <div class="presenter-stage">
      <button type="button" class="presenter-arrow" id="presenter-prev" aria-label="Previous screen">‹</button>
      <button type="button" class="presenter-frame" id="presenter-next" aria-label="Next screen">
        <img id="presenter-img" alt="" width="393" height="852" />
      </button>
      <button type="button" class="presenter-arrow" id="presenter-forward" aria-label="Next screen">›</button>
    </div>
    <div class="presenter-bar">
      <p id="presenter-count">1 / 5</p>
      <p id="presenter-title">Log in</p>
      <div class="presenter-actions">
        <button type="button" id="presenter-restart">Restart</button>
        <label>Flow
          <select id="presenter-select">
            <option value="journey">Full journey</option>
            <option value="find">Find a space</option>
            <option value="share">Pass it on</option>
          </select>
        </label>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const img = root.querySelector("#presenter-img");
  const count = root.querySelector("#presenter-count");
  const title = root.querySelector("#presenter-title");
  const flowName = root.querySelector("#presenter-flow");
  const select = root.querySelector("#presenter-select");
  let flowKey = "journey";
  let index = 0;

  function frames() {
    return FLOWS[flowKey].frames.map((id) => FRAMES[id]);
  }

  function render() {
    const list = frames();
    const frame = list[index];
    img.src = frame.src;
    img.alt = frame.alt;
    count.textContent = `${index + 1} / ${list.length}`;
    title.textContent = frame.title;
    flowName.textContent = FLOWS[flowKey].name;
    select.value = flowKey;
  }

  function open(key) {
    flowKey = FLOWS[key] ? key : "journey";
    index = 0;
    render();
    root.hidden = false;
    document.body.classList.add("is-presenting");
  }

  function close() {
    root.hidden = true;
    document.body.classList.remove("is-presenting");
  }

  function step(delta) {
    const list = frames();
    const next = index + delta;
    if (next < 0 || next >= list.length) return;
    index = next;
    render();
  }

  openers.forEach((button) => {
    button.addEventListener("click", () => open(button.getAttribute("data-present") || "journey"));
  });
  root.querySelector("#presenter-close").addEventListener("click", close);
  root.querySelector("#presenter-prev").addEventListener("click", () => step(-1));
  root.querySelector("#presenter-forward").addEventListener("click", () => step(1));
  root.querySelector("#presenter-next").addEventListener("click", () => step(1));
  root.querySelector("#presenter-restart").addEventListener("click", () => {
    index = 0;
    render();
  });
  select.addEventListener("change", () => open(select.value));

  document.addEventListener("keydown", (event) => {
    if (root.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight" || event.key === " ") {
      event.preventDefault();
      step(1);
    }
    if (event.key === "ArrowLeft") step(-1);
  });

  if (new URLSearchParams(location.search).has("present")) open("journey");
})();
