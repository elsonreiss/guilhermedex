(function () {
  "use strict";

  var detail = document.getElementById("detail");

  function titleFromFile(file) {
    return file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").toLowerCase();
  }

  var file = new URLSearchParams(window.location.search).get("foto");
  var index = -1;
  for (var i = 0; i < GUILHERMES.length; i++) {
    if (GUILHERMES[i].file === file) {
      index = i;
      break;
    }
  }

  if (index === -1) {
    detail.innerHTML =
      '<p class="empty">Foto não encontrada. <a href="index.html">Voltar para a Guilhermedex</a>.</p>';
    return;
  }

  var item = GUILHERMES[index];
  var number = index + 1;
  var title = item.title || titleFromFile(item.file);

  detail.innerHTML =
    '<article class="card card-detail" data-name="' + title + '">' +
    '  <a class="card-image" href="assets/images/' + item.file + '" target="_blank">' +
    '    <img src="assets/images/' + item.file + '" alt="' + title + '">' +
    "  </a>" +
    '  <div class="card-info">' +
    '    <h1 class="card-title">' +
    '      <span class="card-number">#' + number + ":</span> " + title +
    "    </h1>" +
    "  </div>" +
    "</article>";
})();
