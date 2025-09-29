export const encodeFormData = (data: any) =>
  Object.keys(data)
    .map((key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key])) // Encode key-value pairs
    .join("&"); // Join as query string
