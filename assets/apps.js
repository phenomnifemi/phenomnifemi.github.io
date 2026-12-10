fetch('../assets/apps.json')
  .then(function (r) { return r.json(); })
  .then(function (data) {
    var list = document.getElementById('app-list');
    list.innerHTML = '';
    data.apps.forEach(function (a) {
      var li = document.createElement('li');
      li.textContent = a.name + ' (' + a.category + ', version ' + a.version + ', ' + a.size_mb + ' MB)';
      list.appendChild(li);
    });
  })
  .catch(function () {
    document.getElementById('app-list').innerHTML = '<li>Could not load the app list. Reload the page.</li>';
  });
