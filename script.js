function applyPrompt(btn) {
        document.getElementById("customPrompt").value = btn.innerText;
      }

      /* Option Button Toggle */
      document.querySelectorAll(".options").forEach((group) => {
        group.addEventListener("click", (e) => {
          if (e.target.classList.contains("option-btn")) {
            [...group.children].forEach((b) => b.classList.remove("active"));
            e.target.classList.add("active");
          }
        });
      });

      /* Generate Image */
      function startGeneration() {
        const prompt = document.getElementById("customPrompt").value.trim();
        if (!prompt) return alert("Please enter or choose a prompt!");

        function getSizeDimensions(ratio) {
          switch (ratio) {
            case "1:1":
              return { w: 600, h: 600 };
            case "16:9":
              return { w: 800, h: 450 };
            case "9:16":
              return { w: 450, h: 800 };
            default:
              return { w: 600, h: 600 };
          }
        }

        const selectedModel = document.querySelector("#modelOptions .active")
          .dataset.value;
        const selectedSize = document.querySelector("#sizeOptions .active")
          .dataset.value;

        const { w, h } = getSizeDimensions(selectedSize);

        console.log("MODEL:", selectedModel);
        console.log("SIZE:", selectedSize, w, h);

        document.getElementById("loading").style.display = "block";
        const img = document.getElementById("genImage");
        img.style.display = "none";

        setTimeout(() => {
          img.src = `https://picsum.photos/${w}/${h}?random=` + Math.random();
          img.onload = () => {
            document.getElementById("loading").style.display = "none";
            img.style.display = "block";
          };
        }, 1200);
      }

      /* Download */
      function downloadImage() {
        const img = document.getElementById("genImage").src;
        const link = document.createElement("a");
        link.href = img;
        link.download = "AI-Generated.png";
        link.click();
      }

      /* Delete */
      function deleteImage() {
        document.getElementById("genImage").style.display = "none";
      }