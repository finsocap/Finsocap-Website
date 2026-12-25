export interface PublicService {
  id: number | string;
  name: string;
  category: string;
  description?: string;
  startingClientPrice?: number;
  price?: number;
  partnerProfit?: number;
  processingTime?: string;
  time?: string;
  requiredDocuments?: string[];
  status?: string;
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || "https://finsocap.cloud/api").replace(/\/+$/, "");

export async function fetchPublicServices(): Promise<PublicService[]> {
  try {
    const res = await fetch(`${API_BASE}/public/services`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return [];
    const json = await res.json();
    const rawList = Array.isArray(json?.data) ? json.data : Array.isArray(json) ? json : [];
    return rawList.map((item: any, idx: number) => ({
      id: item.id ?? idx + 1,
      name: item.name || item.serviceName || "Compliance Service",
      category: item.category || item.categoryName || "General",
      description: item.description || item.subtitle || "",
      startingClientPrice: Number(item.startingClientPrice ?? item.price ?? 0),
      price: Number(item.price ?? item.startingClientPrice ?? 0),
      partnerProfit: Number(item.partnerProfit ?? 0),
      processingTime: item.processingTime || item.time || "3 - 7 Days",
      requiredDocuments: Array.isArray(item.requiredDocuments) ? item.requiredDocuments : [],
      status: item.status || "Active",
    }));
  } catch {
    return [];
  }
}

