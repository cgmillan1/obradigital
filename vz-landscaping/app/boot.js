/* Fast start: the demo runs on sample data in the browser, so it skips the database library (about 200 KB from a CDN). The PDF library loads after the first screen is drawn. */
(function () {
  var demo = /[?&]demo/.test(location.search);
  if (!demo) document.write('<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/dist/umd/supabase.js" integrity="sha384-uteMfOloLDGt042uDz+xHGF3ym63/WQ6rFq7murQRG8Ih7QrXGEGNtWd8688sb4O" crossorigin="anonymous"><\/script>');
  window.__loadPdfLib = function () {
    if (window.jspdf || window.__pdfLibLoading) return;
    window.__pdfLibLoading = true;
    var s = document.createElement('script'); s.src = 'vendor/jspdf.umd.min.js?v=9'; document.head.appendChild(s);
  };
  addEventListener('load', function () { setTimeout(window.__loadPdfLib, 900); });
})();
