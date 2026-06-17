import http from "http";

const data = JSON.stringify({ email: "admin@minimart.com", password: "admin123" });

const req = http.request(
  {
    hostname: "localhost",
    port: 5000,
    path: "/api/auth/login",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(data),
    },
  },
  (res) => {
    let body = "";
    res.on("data", (chunk) => (body += chunk));
    res.on("end", () => {
      console.log("Status:", res.statusCode);
      console.log("Body:", body);
      const parsed = JSON.parse(body);
      if (parsed.accessToken) {
        console.log("✅ Login successful! Token received.");
      } else {
        console.log("❌ Login failed.");
      }
    });
  }
);
req.write(data);
req.end();