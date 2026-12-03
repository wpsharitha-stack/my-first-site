import { onRequestGet as __api_quotes_js_onRequestGet } from "E:\\SHRK\\Website\\my-first-site\\functions\\api\\quotes.js"
import { onRequestPost as __api_quotes_js_onRequestPost } from "E:\\SHRK\\Website\\my-first-site\\functions\\api\\quotes.js"

export const routes = [
    {
      routePath: "/api/quotes",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_quotes_js_onRequestGet],
    },
  {
      routePath: "/api/quotes",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_quotes_js_onRequestPost],
    },
  ]