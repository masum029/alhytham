export function getPhoneHref(phone: string): string {
  const primaryNumber = phone.split(",")[0].replace(/[^\d+]/g, "");
  return `tel:${primaryNumber}`;
}

export function getMapHref(mapUrl: string, address: string): string {
  const parsedUrl = new URL(mapUrl);
  const isEmptyMapDestination =
    parsedUrl.hostname === "maps.app.goo.gl" &&
    parsedUrl.pathname === "/" &&
    !parsedUrl.search;

  return isEmptyMapDestination
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
    : mapUrl;
}
