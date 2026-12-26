// Registers two read-only tools with a browser's WebMCP interface when one exists.
// Silent no-op everywhere else.
(function () {
  var mc = navigator && navigator.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;
  function mdUrl() {
    var l = document.querySelector('link[rel="alternate"][type="text/markdown"]');
    return l ? l.href : null;
  }
  try {
    mc.registerTool({
      name: 'get_current_page_markdown',
      description: 'Returns this page as markdown: title, description, URL and full content.',
      inputSchema: { type: 'object', properties: {} },
      execute: function () {
        var u = mdUrl();
        if (!u) return { content: [{ type: 'text', text: document.title }] };
        return fetch(u).then(function (r) { return r.text(); }).then(function (t) { return { content: [{ type: 'text', text: t }] }; });
      },
    });
    mc.registerTool({
      name: 'list_agent_ready_resources',
      description: 'Lists machine-readable resources for this site: sitemap, llms.txt, llms-full.txt and the API catalog.',
      inputSchema: { type: 'object', properties: {} },
      execute: function () {
        var o = location.origin;
        return { content: [{ type: 'text', text: [o + '/sitemap-index.xml', o + '/llms.txt', o + '/llms-full.txt', o + '/.well-known/api-catalog', mdUrl()].filter(Boolean).join('\n') }] };
      },
    });
  } catch (e) {}
})();
