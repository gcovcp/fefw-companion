const cache = new Map();

export async function loadData(fileName) {
  if (cache.has(fileName)) {
    return cache.get(fileName);
  }

  const response = await fetch(`./data/${fileName}`);
  if (!response.ok) {
    throw new Error(`Erro ao carregar data/${fileName}: ${response.status}`);
  }

  const data = await response.json();
  cache.set(fileName, data);
  return data;
}