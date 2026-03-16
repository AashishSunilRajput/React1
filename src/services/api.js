const API_BASE = "/ci4-api/public/api";

export const getBlogs = async () => {
  const res = await fetch(`${API_BASE}/blogs`);
  if (!res.ok) throw new Error("API Error");
  return res.json();
};

export const getNews = async () => {
  const res = await fetch(`${API_BASE}/news`);
  if (!res.ok) throw new Error("News API Error");
  return res.json();
};

export const getServices = async () => {
  const res = await fetch(`${API_BASE}/services`);
  if (!res.ok) throw new Error("API Error");
  return res.json();
};

export const submitContact = async (data) => {
  const res = await fetch(`${API_BASE}/contact-formdata`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to submit contact");
  return res.json();
};