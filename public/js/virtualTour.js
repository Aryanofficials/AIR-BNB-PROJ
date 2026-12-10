(() => {
  const viewerEl = document.getElementById("panorama-viewer");
  if (!viewerEl || typeof pannellum === "undefined") return;

  const panoramas = (typeof listing !== "undefined" && Array.isArray(listing.panoramaImages))
    ? listing.panoramaImages
    : [];

  if (panoramas.length === 0) return;

  const scenes = {};
  panoramas.forEach((pano, idx) => {
    const hotSpots = [];
    if (idx < panoramas.length - 1) {
      const nextPano = panoramas[idx + 1];
      hotSpots.push({
        pitch: -5,
        yaw: 35,
        type: "scene",
        text: `Go to ${nextPano.label || nextPano.room}`,
        sceneId: nextPano.room,
      });
    }
    if (idx > 0) {
      const prevPano = panoramas[idx - 1];
      hotSpots.push({
        pitch: -5,
        yaw: -145,
        type: "scene",
        text: `Back to ${prevPano.label || prevPano.room}`,
        sceneId: prevPano.room,
      });
    }

    scenes[pano.room] = {
      title: pano.label || pano.room,
      type: "equirectangular",
      panorama: pano.url,
      autoLoad: idx === 0,
      hotSpots,
    };
  });

  const viewer = pannellum.viewer("panorama-viewer", {
    default: {
      firstScene: panoramas[0].room,
      sceneFadeDuration: 800,
      autoLoad: true,
    },
    scenes,
  });

  const roomBtns = document.querySelectorAll(".tour-room-btn");
  const prevBtn = document.getElementById("tour-prev-btn");
  const nextBtn = document.getElementById("tour-next-btn");
  const activeLabel = document.getElementById("tour-active-label");

  function updateControls(sceneId) {
    const idx = panoramas.findIndex((p) => p.room === sceneId);
    if (idx === -1) return;

    roomBtns.forEach((btn) => {
      const isActive = btn.dataset.room === sceneId;
      btn.classList.toggle("btn-brand", isActive);
      btn.classList.toggle("btn-outline-dark", !isActive);
    });

    if (activeLabel) {
      activeLabel.textContent = panoramas[idx].label || panoramas[idx].room;
    }

    if (prevBtn) {
      prevBtn.disabled = idx === 0;
      prevBtn.dataset.targetRoom = idx > 0 ? panoramas[idx - 1].room : "";
    }
    if (nextBtn) {
      nextBtn.disabled = idx === panoramas.length - 1;
      nextBtn.dataset.targetRoom = idx < panoramas.length - 1 ? panoramas[idx + 1].room : "";
    }
  }

  roomBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.room;
      if (target) viewer.loadScene(target);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (prevBtn.dataset.targetRoom) viewer.loadScene(prevBtn.dataset.targetRoom);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (nextBtn.dataset.targetRoom) viewer.loadScene(nextBtn.dataset.targetRoom);
    });
  }

  viewer.on("scenechange", (sceneId) => {
    updateControls(sceneId);
  });

  updateControls(panoramas[0].room);
})();
