fetch('/api/hello')
  .then(r => r.json())
  .then(d => { document.getElementById('msg').textContent = `${d.message} @ ${d.host}`; })
  .catch(e => { document.getElementById('msg').textContent = 'error: ' + e; });