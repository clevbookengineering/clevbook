export default async function FetchData() {
  const url = "http://localhost:8085/api/users/register";
  const bodyData = {
    name: "assistantai technical director",
    email: "assistantaitech@support",
    password: "Sierra373474",
  };
  const requestProtocol = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bodyData),
  };
  try {
    const response = await fetch(url, requestProtocol);
    console.warn(JSON.stringify(response.json()));
  } catch (e) {
    if (e) console.warn(e.message);
  }
}
