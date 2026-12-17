import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const ROUTES = [
  "/",
  "/contabilidade-para-empresas",
  "/pericia-contabil",
  "/abrir-empresa",
  "/calculadora-de-custo-para-tirar-cnpj",
  "/calculadora-clt-pj",
  "/calculadora-reforma-tributaria",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date("2026-12-17"),
  }));
}
