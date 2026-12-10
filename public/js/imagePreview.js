(() => {
    const inputs = document.querySelectorAll(".room-file-input");
    if (!inputs.length) return;

    inputs.forEach((fileInput) => {
        const previewId = fileInput.dataset.previewTarget;
        const previewContainer = previewId ? document.getElementById(previewId) : null;
        if (!previewContainer) return;

        const maxFiles = parseInt(fileInput.dataset.maxFiles || "5", 10);
        const dataTransfer = new DataTransfer();

        function renderPreviews() {
            previewContainer.innerHTML = "";
            const files = Array.from(dataTransfer.files);

            files.forEach((file, index) => {
                const col = document.createElement("div");
                col.className = maxFiles === 1 ? "col-12" : "col-6 col-sm-4 col-md-3";

                const card = document.createElement("div");
                card.className = "position-relative border rounded overflow-hidden bg-light";
                card.style.height = maxFiles === 1 ? "120px" : "96px";

                const img = document.createElement("img");
                img.src = URL.createObjectURL(file);
                img.alt = file.name;
                img.className = "w-100 h-100 object-fit-cover";
                img.onload = () => URL.revokeObjectURL(img.src);

                const removeBtn = document.createElement("button");
                removeBtn.type = "button";
                removeBtn.className = "btn btn-sm btn-danger position-absolute top-0 end-0 m-1 py-0 px-1";
                removeBtn.innerHTML = "&times;";
                removeBtn.title = "Remove image";
                removeBtn.addEventListener("click", () => {
                    const updated = new DataTransfer();
                    Array.from(dataTransfer.files).forEach((f, i) => {
                        if (i !== index) updated.items.add(f);
                    });
                    dataTransfer.items.clear();
                    Array.from(updated.files).forEach((f) => dataTransfer.items.add(f));
                    fileInput.files = dataTransfer.files;
                    renderPreviews();
                });

                card.appendChild(img);
                card.appendChild(removeBtn);
                col.appendChild(card);
                previewContainer.appendChild(col);
            });
        }

        fileInput.addEventListener("change", () => {
            if (maxFiles === 1) {
                dataTransfer.items.clear();
            }
            for (const file of fileInput.files) {
                if (dataTransfer.files.length >= maxFiles) {
                    alert(`You can upload up to ${maxFiles} image(s) for this section.`);
                    break;
                }
                dataTransfer.items.add(file);
            }
            fileInput.files = dataTransfer.files;
            renderPreviews();
        });
    });
})();
