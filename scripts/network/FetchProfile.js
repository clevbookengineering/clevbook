export default async function FetchProfile(id) {
  let url = "http://10.253.0.15:8085/profile/download/user";
  const getProtocol = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(id),
  };
  try {
    console.warn("100 Get profile tracker");
    const getResponse = await fetch(url, getProtocol);
    const profileDetails = await getResponse.json();
    console.warn(profileDetails);
  } catch (e) {
    if (e) {
      console.warn(e);
    }
  }
}
