async function requestJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Solicitud fallida en ${url}. Estado: ${response.status}`);
  }
  if (response.status === 204) return null;
  return response.json();
}

export function getData(url) {
  return requestJson(url);
}

export function postData(url, data) {
  return requestJson(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

export function patchData(url, data) {
  return requestJson(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

export function putData(url, data) {
  return requestJson(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

export function deleteData(url) {
  return requestJson(url, { method: 'DELETE' });
}
