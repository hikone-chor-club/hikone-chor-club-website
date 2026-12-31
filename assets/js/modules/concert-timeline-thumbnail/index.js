const thumbnailSelector = "[data-concert-timeline-thumbnail] img";

function removeFailedThumbnail(image) {
    const thumbnail = image.closest("[data-concert-timeline-thumbnail]");
    const content = thumbnail?.parentElement.querySelector("[data-concert-timeline-content]");

    if (!thumbnail || !content) {
        return;
    }

    thumbnail.remove();
    content.classList.remove("col-md-8");
}

document.addEventListener(
    "error",
    (event) => {
        if (event.target instanceof HTMLImageElement && event.target.matches(thumbnailSelector)) {
            removeFailedThumbnail(event.target);
        }
    },
    true
);

document.querySelectorAll(thumbnailSelector).forEach((image) => {
    if (image.complete && image.naturalWidth === 0) {
        removeFailedThumbnail(image);
    }
});
