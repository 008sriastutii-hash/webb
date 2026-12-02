// ==========================
// ALBUMS
// ==========================

const uploadInput = document.getElementById("uploadInput");
const photoGrid = document.getElementById("photoGrid");

if (uploadInput && photoGrid) {

    let photos =
        JSON.parse(localStorage.getItem("snapGaleriPhotos")) || [];

    function displayPhotos() {

        photoGrid.innerHTML = "";

        photos.forEach(function (photo, index) {

            const photoCard = document.createElement("div");
            photoCard.classList.add("photo-card");

            const img = document.createElement("img");
            img.src = photo;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "×";
            deleteButton.classList.add("delete-photo");

            deleteButton.onclick = function () {

                const yakin = confirm("Hapus foto ini?");

                if (yakin) {

                    photos.splice(index, 1);

                    localStorage.setItem(
                        "snapGaleriPhotos",
                        JSON.stringify(photos)
                    );

                    displayPhotos();
                }
            };

            photoCard.appendChild(img);
            photoCard.appendChild(deleteButton);

            photoGrid.appendChild(photoCard);
        });
    }

    uploadInput.addEventListener("change", function () {

        const files = uploadInput.files;

        for (let file of files) {

            const reader = new FileReader();

            reader.onload = function (e) {

                photos.push(e.target.result);

                localStorage.setItem(
                    "snapGaleriPhotos",
                    JSON.stringify(photos)
                );

                displayPhotos();
            };

            reader.readAsDataURL(file);
        }

        uploadInput.value = "";
    });

    displayPhotos();
}


// ==========================
// MEMORIES
// ==========================

const memoryInput = document.getElementById("memoryInput");
const memoryGrid = document.getElementById("memoryGrid");
const memoryTitle = document.getElementById("memoryTitle");
const memoryStory = document.getElementById("memoryStory");

if (memoryInput && memoryGrid) {

    let memories =
        JSON.parse(localStorage.getItem("snapGaleriMemories")) || [];

    function displayMemories() {

        memoryGrid.innerHTML = "";

        memories.forEach(function (memory, index) {

            const memoryCard = document.createElement("div");
            memoryCard.classList.add("memory-card");

            const img = document.createElement("img");
            img.src = memory.photo;

            const title = document.createElement("h3");
            title.textContent = memory.title;

            const story = document.createElement("p");
            story.textContent = memory.story;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "×";
            deleteButton.classList.add("delete-photo");

            deleteButton.onclick = function () {

                const yakin = confirm("Hapus memory ini?");

                if (yakin) {

                    memories.splice(index, 1);

                    localStorage.setItem(
                        "snapGaleriMemories",
                        JSON.stringify(memories)
                    );

                    displayMemories();
                }
            };

            memoryCard.appendChild(img);
            memoryCard.appendChild(title);
            memoryCard.appendChild(story);
            memoryCard.appendChild(deleteButton);

            memoryGrid.appendChild(memoryCard);
        });
    }

    memoryInput.addEventListener("change", function () {

        const file = memoryInput.files[0];

        if (!file) {
            return;
        }

        const title = memoryTitle.value.trim();
        const story = memoryStory.value.trim();

        if (title === "" || story === "") {

            alert("Isi judul dan cerita terlebih dahulu.");

            memoryInput.value = "";

            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {

            const newMemory = {
                photo: e.target.result,
                title: title,
                story: story
            };

            memories.push(newMemory);

            localStorage.setItem(
                "snapGaleriMemories",
                JSON.stringify(memories)
            );

            memoryTitle.value = "";
            memoryStory.value = "";
            memoryInput.value = "";

            displayMemories();
        };

        reader.readAsDataURL(file);
    });

    displayMemories();
}