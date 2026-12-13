// GA4: shares the measurement ID in ../config.js with the 30-day app. ?test=1 turns sending off and logs to the console.
(function(){
  var CFG=window.ENOUGH30_CONFIG||{};
  var TEST=new URLSearchParams(location.search).has('test');
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  if(CFG.ga4Id&&!TEST){
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(CFG.ga4Id);document.head.appendChild(s);
    gtag('js',new Date());gtag('config',CFG.ga4Id);
  }
  window.track=function(name,params){
    if(TEST||CFG.debug)console.log('[track]',name,params||{});
    if(CFG.ga4Id&&!TEST)gtag('event',name,params||{});
  };
})();
