export default async function PostCenter(url, body, stringify = true) {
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
    const profileDetails = await getResponse.json();
    postRes = await profileDetails;
    console.log("Reasult " + JSON.stringify(profileDetails));
  } catch (e) {
    if (e) {
      console.warn(e.message);
    }
  }
  return postRes;
}
