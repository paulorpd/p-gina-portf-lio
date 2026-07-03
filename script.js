
    document.addEventListener("click", function (event) {
      const purpleEffect = document.createElement("span");

      purpleEffect.classList.add("click-purple");
      purpleEffect.style.left = event.clientX + "px";
      purpleEffect.style.top = event.clientY + "px";

      document.body.appendChild(purpleEffect);

      setTimeout(function () {
        purpleEffect.remove();
      }, 700);
    });
