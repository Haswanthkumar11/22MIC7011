import axios from 'axios';

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJoYXN3YW50aC4yMm1pYzcwMTFAdml0YXBzdHVkZW50LmFjLmluIiwiZXhwIjoxNzc4OTMyMjE3LCJpYXQiOjE3Nzg5MzEzMTcsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI0NmRmYTIxNy02YmEyLTQ0ZTYtYWUxNC05OGU2ZjQwNGJkNTgiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJkIHMgdiBoYXN3YW50aCBrdW1hciIsInN1YiI6ImFjMzIxNmNlLTliZmItNGZhYS04NDBmLTdiYjMzYWFmNjVmNCJ9LCJlbWFpbCI6Imhhc3dhbnRoLjIybWljNzAxMUB2aXRhcHN0dWRlbnQuYWMuaW4iLCJuYW1lIjoiZCBzIHYgaGFzd2FudGgga3VtYXIiLCJyb2xsTm8iOiIyMm1pYzcwMTEiLCJhY2Nlc3NDb2RlIjoiU2ZGdVdnIiwiY2xpZW50SUQiOiJhYzMyMTZjZS05YmZiLTRmYWEtODQwZi03YmIzM2FhZjY1ZjQiLCJjbGllbnRTZWNyZXQiOiJGblhleGRYTXpBZWVWakRxIn0.lGutU8n-AzVD4NrWHQNsM7AOMiotV9EPhjFHgexTzrQ";

export const fetchNotifications = async (page = 1, limit = 100, type = '') => {
  try {
    let url = `http://4.224.186.213/evaluation-service/notifications?page=${page}&limit=${limit}`;
    if (type) url += `&notification_type=${encodeURIComponent(type)}`;

    const res = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    return res.data.notifications || [];
  } catch (err) {
    console.error('fetchNotifications error', err?.response || err.message || err);
    return [];
  }
};
