export default async function StandardHttpRequest(url, body, stringify = true) {
  let postRes = "";
  if (stringify) body = JSON.stringify(body);
  const getProtocol = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: body,
  };
  try {
    console.warn("100 Get profile tracker");
    const getResponse = await fetch(url, getProtocol);
    if (getResponse.ok) {
      const objectResponse = await getResponse.json();
      postRes = objectResponse;
    }
  } catch (e) {
    if (e) {
      console.warn(e);
      postRes = null;
    }
  }
  return postRes;
}
