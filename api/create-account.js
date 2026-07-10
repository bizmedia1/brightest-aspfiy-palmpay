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

  try {

    const {
      firstName,
      lastName,
      email,
      phone
    } = req.body;

    if (!firstName || !lastName || !email || !phone) {
      return res.status(400).json({
        status: false,
        message: "Missing required fields."
      });
    }

    // Generate unique reference
    const reference =
      "GLAM_" +
      Date.now() +
      "_" +
      Math.floor(Math.random() * 100000);

    // Your webhook URL
    const webhookUrl =
      "https://brightest-aspfiy-palmpay.vercel.app/api/webhook";

    // Call Aspfiy
    const response = await fetch(
      "https://api-v1.aspfiy.com/reserve-palmpay/",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.ASPFIY_SECRET_KEY}`,
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          email,
          reference,
          firstName,
          lastName,
          phone,
          webhookUrl
        })
      }
    );

    const data = await response.json();

    return res.status(response.status).json(data);

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      status: false,
      message: "Internal Server Error",
      error: error.message
    });

  }

}
