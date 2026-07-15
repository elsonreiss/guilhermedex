(function () {
  "use strict";

  var grid = document.getElementById("grid");

  function titleFromFile(file) {
    return file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").toLowerCase();
  }

  // GUILHERMES está em ordem cronológica; exibe os mais recentes primeiro.
  GUILHERMES.forEach(function (item, index) {
    var number = index + 1;
    var title = item.title || titleFromFile(item.file);

    var card = document.createElement("article");
    card.className = "card";
    card.dataset.name = title;

    card.innerHTML =
      '<a class="card-image" href="guilherme.html?foto=' + encodeURIComponent(item.file) + '">' +
      '  <img src="assets/images/' + item.file + '" alt="' + title + '" loading="lazy">' +
      "</a>" +
      '<div class="card-info">' +
      '  <h2 class="card-title">' +
      '    <span class="card-number">#' + number + ":</span> " + title +
      "  </h2>" +
      "</div>";

    grid.prepend(card);
  });

  if (!GUILHERMES.length) {
    grid.innerHTML = '<p class="empty">Nenhuma foto ainda. Adicione uma em guilhermes.js.</p>';
  }
})();
