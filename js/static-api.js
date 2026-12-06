(function(){
  var D = window.__RISHA__ || {};
  var orig = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function(input, init){
    var url = (typeof input === 'string') ? input : ((input && input.url) || '');
    var m = String(url).match(/\/api\/([A-Za-z0-9_\/-]+)/);
    if (m) {
      var key = m[1].replace(/\/+$/,'');
      if (Object.prototype.hasOwnProperty.call(D, key)) {
        return Promise.resolve(new Response(JSON.stringify(D[key]), {status:200, headers:{'Content-Type':'application/json; charset=utf-8'}}));
      }
    }
    return orig ? orig(input, init) : Promise.reject(new Error('offline'));
  };
})();
