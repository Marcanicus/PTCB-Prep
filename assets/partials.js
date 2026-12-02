/* Injects the shared header + footer partials into the current page.
   Loaded at the end of <body>, AFTER assets/theme.js, so the page content is
   already in the DOM and theme.js runs once on the real body (not on the
   cloned template). */
(function () {
  function loadPartial(url, callback) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", url, true);
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 400) callback(xhr.responseText);
      else console.error("Failed to load partial:", url, xhr.status);
    };
    xhr.onerror = function () {
      console.error("Network error loading partial:", url);
    };
    xhr.send();
  }

  loadPartial("partials/header.html", function (html) {
    var header = document.querySelector("header");
    if (header) header.replaceWith(...document.createRange().createContextualFragment(html));
    else document.body.insertAdjacentHTML("afterbegin", html);
  });

  loadPartial("partials/footer.html", function (html) {
    var footer = document.querySelector("footer");
    if (footer) footer.replaceWith(...document.createRange().createContextualFragment(html));
    else document.body.insertAdjacentHTML("beforeend", html);
  });
})();
