(function(){
  var L=[["zh","繁體中文","zh-Hant"],["en","English","en"]];
  var q=(location.search.match(/[?&]lang=(\w+)/)||[])[1];
  var cur=q||localStorage.getItem("legalLang")||(/^zh/i.test(navigator.language)?"zh":"en");
  if(cur!=="zh")cur="en";
  var nav=document.getElementById("langs");
  function set(k){cur=k;var x=L.filter(function(l){return l[0]===k})[0];document.documentElement.lang=x[2];
    try{localStorage.setItem("legalLang",k)}catch(e){}
    [].forEach.call(nav.children,function(b){b.setAttribute("aria-pressed",b.dataset.k===k)});}
  L.forEach(function(l){var b=document.createElement("button");b.textContent=l[1];b.dataset.k=l[0];b.onclick=function(){set(l[0])};nav.appendChild(b)});
  set(cur);
})();
