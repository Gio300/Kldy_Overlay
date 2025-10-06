// minimal script. Allows toggling logo visibility via URL query params.
// e.g. index.html?logo=0 to hide.
(function(){
  const params = new URLSearchParams(location.search);
  if (params.get('logo') === '0') {
    const logo = document.getElementById('kloudy-logo');
    if (logo) logo.style.display = 'none';
  }
})();
