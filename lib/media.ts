const API_BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export function resolveMediaUrl(url: string | null | undefined): string | null {
    if (!url) return null;
    if (/^[a-z][a-z\d+.-]*:/i.test(url) || url.startsWith("//")) return url;
    if (!API_BASE_URL) return url;

    return new URL(url, `${API_BASE_URL.replace(/\/+$/, "")}/`).toString();
}
