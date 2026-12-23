export function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    timeZone: "UTC",
  });
}

