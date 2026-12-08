// Image d'aperçu (WhatsApp, Facebook…) d'un lien « Ma sélection » partagé : les œuvres du panier côte à côte.
import { ImageResponse } from "next/og";
import { collectionMur } from "../../../lib/collectionMur";

export const revalidate = 86400;

const abs = (u) => (u && u.startsWith("/") ? `https://www.sibcod.com${u}` : u);

export async function GET(req) {
  const panier = new URL(req.url).searchParams.get("panier") || "";
  const { collection, alias } = await collectionMur("en");
  const parId = Object.fromEntries(collection.map((c) => [c.id, c]));
  const items = panier.split(",").map((x) => x.split("~")[0]).map((id) => parId[id] || parId[alias[id]]).filter(Boolean).slice(0, 4);
  const n = Math.max(items.length, 1);
  const h = 470;
  const w = Math.min(Math.floor((1200 - 80 - (n - 1) * 30) / n), Math.round(h * 0.8));
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, background: "#f5f1ea", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 30, alignItems: "flex-end" }}>
          {items.map((o) => (
            <div key={o.id} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <img src={abs(o.img)} width={w} height={Math.round(w / (o.ratio || 0.8))} style={{ objectFit: "cover", boxShadow: "0 8px 24px rgba(0,0,0,.18)" }} />
              <div style={{ marginTop: 14, fontSize: 26, color: "#2a2723" }}>{o.titre}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 22, fontSize: 20, letterSpacing: 6, color: "#6d675f" }}>SIBCOD</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
