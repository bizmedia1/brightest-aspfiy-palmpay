export default async function handler(req, res) {

  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({
      status: false,
      message: "Method Not Allowed"
    });
  }

  const {
    firstName,
    lastName,
    email,
    phone
  } = req.body;

  return res.status(200).json({
    status: true,
    message: "Request received successfully.",
    received: {
      firstName,
      lastName,
      email,
      phone
    }
  });

}
