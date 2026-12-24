import { defineConfig, loadEnv } from "vite";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const page = (name) => fileURLToPath(new URL(`./${name}`, import.meta.url));
const pages = ["sales", "laptops", "printers", "parts", "services", "refills"];
const aliases = { shop: "/sales", business: "/laptops#pcs", service: "/services" };

function redirectPage(target) {
  const [path, fragment] = target.split("#");
  const destination = JSON.stringify(path);
  const fallback = JSON.stringify(fragment ? "#" + fragment : "");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${target}">
<title>Page moved</title><script>location.replace(${destination} + location.search + (location.hash || ${fallback}));</script>
</head><body><a href="${target}">Continue</a></body></html>`;
}

function cleanPageRoutes() {
  function middleware(preview) {
    return (req, res, next) => {
      if (!req.url || !["GET", "HEAD"].includes(req.method)) return next();
      const url = new URL(req.url, "http://localhost");
      const path = url.pathname;
      const legacy = path.match(/^\/(sales|laptops|printers|parts|services|refills|shop|business|service)(?:\.html|\/index\.html|\/)?$/);
      if (path === "/index.html" || path === "/img/brands/credits.html") {
        res.writeHead(308, { Location: (path === "/index.html" ? "/" : "/credits") + url.search });
        return res.end();
      }
      if (legacy) {
        const name = legacy[1];
        const target = aliases[name] || "/" + name;
        if (path !== "/" + name || aliases[name]) {
          const [dest, fragment] = target.split("#");
          res.writeHead(308, { Location: dest + url.search + (fragment ? "#" + fragment : "") });
          return res.end();
        }
        req.url = (preview ? `/${name}/index.html` : `/${name}.html`) + url.search;
      } else if (path === "/credits" || path === "/credits/") {
        req.url = "/credits/index.html" + url.search;
      }
      next();
    };
  }

  return {
    name: "clean-page-routes",
    configureServer(server) {
      server.middlewares.use(middleware(false));
      return () => server.middlewares.use(notFound(server, false));
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware(true));
      return () => server.middlewares.use(notFound(server, true));
    },
    writeBundle(options) {
      const out = resolve(options.dir || "dist");
      for (const name of pages) {
        mkdirSync(resolve(out, name), { recursive: true });
        copyFileSync(resolve(out, name + ".html"), resolve(out, name, "index.html"));
        writeFileSync(resolve(out, name + ".html"), redirectPage("/" + name));
      }
      for (const [name, target] of Object.entries(aliases)) {
        mkdirSync(resolve(out, name), { recursive: true });
        writeFileSync(resolve(out, name, "index.html"), redirectPage(target));
        writeFileSync(resolve(out, name + ".html"), redirectPage(target));
      }
    },
  };
}

function notFound(server, preview) {
  return async (req, res, next) => {
    if (!req.url || !["GET", "HEAD"].includes(req.method)) return next();
    const pathname = new URL(req.url, "http://localhost").pathname;
    if (["/index.html", "/404.html", "/credits/index.html", ...pages.map((name) => "/" + name + ".html")].includes(pathname)) return next();
    const acceptsHtml = (req.headers.accept || "").includes("text/html");
    if (!acceptsHtml && /\.[^/]+$/.test(pathname) && !pathname.endsWith(".html")) return next();
    try {
      const file = preview
        ? resolve(server.config.root, server.config.build.outDir, "404.html")
        : page("404.html");
      const source = readFileSync(file, "utf8");
      const html = preview ? source : await server.transformIndexHtml("/404.html", source);
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(req.method === "HEAD" ? undefined : html);
    } catch (error) {
      next(error);
    }
  };
}

function localSeo(origin) {
  const routes = ["/", ...pages.map((name) => "/" + name)];
  return {
    name: "local-seo",
    transformIndexHtml(html, context) {
      if (!origin) return html;
      const name = context.filename.split(/[\\/]/).pop();
      const route = name === "index.html" ? "/" : pages.includes(name.replace(/\.html$/, ""))
        ? "/" + name.replace(/\.html$/, "") : null;
      if (!route) return html;
      const url = origin + route;
      if (route === "/") {
        html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, start, json, end) => {
          const business = JSON.parse(json);
          business.url = url;
          business.logo = origin + "/logo.png";
          return start + JSON.stringify(business) + end;
        });
      }
      return html.replace("</head>", `  <link rel="canonical" href="${url}" />\n  <meta property="og:url" content="${url}" />\n</head>`);
    },
    writeBundle(options) {
      if (!origin) return;
      const out = resolve(options.dir || "dist");
      const urls = routes.map((route) => `  <url><loc>${origin}${route}</loc></url>`).join("\n");
      writeFileSync(resolve(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      writeFileSync(resolve(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const configured = process.env.SITE_URL || loadEnv(mode, process.cwd(), "SITE_URL").SITE_URL;
  let origin = "";
  if (configured) {
    const url = new URL(configured);
    if (!["http:", "https:"].includes(url.protocol) || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
      throw new Error("SITE_URL must be a site origin, such as https://example.com");
    }
    origin = url.origin;
  }
  return {
  appType: "mpa",
  plugins: [cleanPageRoutes(), localSeo(origin)],
  build: {
    rollupOptions: {
      input: {
        main: page("index.html"),
        notFound: page("404.html"),
        sales: page("sales.html"),
        laptops: page("laptops.html"),
        printers: page("printers.html"),
        parts: page("parts.html"),
        services: page("services.html"),
        shop: page("shop.html"),
        refills: page("refills.html"),
        business: page("business.html"),
      },
    },
  },
  };
});
