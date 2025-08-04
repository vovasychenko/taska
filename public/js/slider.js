document.addEventListener("DOMContentLoaded", function () {
  const imageWrappers = document.querySelectorAll(".img-imageWrapper");

  imageWrappers.forEach((imageWrapper) => {
    const imageSlider = imageWrapper.querySelector(".imageSliderWrap");
    const afterimageWrapper = imageWrapper.querySelector(
      ".img-after-imageWrapper"
    );

    let isDragging = false;

    const startDrag = (clientX) => {
      const bounds = imageWrapper.getBoundingClientRect();
      let imageOffsetX = clientX - bounds.left;
      imageOffsetX = Math.max(0, Math.min(imageOffsetX, bounds.width));
      const percent = (imageOffsetX / bounds.width) * 100;

      afterimageWrapper.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
      imageSlider.style.left = `${percent}%`;
    };

    imageSlider.addEventListener("mousedown", (e) => {
      isDragging = true;
      startDrag(e.clientX);
    });

    window.addEventListener("mouseup", () => {
      isDragging = false;
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      startDrag(e.clientX);
    });

    imageSlider.addEventListener("touchstart", (e) => {
      isDragging = true;
      startDrag(e.touches[0].clientX);
    });

    window.addEventListener("touchend", () => {
      isDragging = false;
    });

    window.addEventListener("touchmove", (e) => {
      if (!isDragging) return;
      startDrag(e.touches[0].clientX);
    });
  });
});
