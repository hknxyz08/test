const TARGET_URL = "https://locket.hoangkhanhnam.id.vn/generateFilteredImage";

$httpClient.post(
  {
    url: TARGET_URL,
    headers: { "Content-Type": "application/json" },
    body: $request.body || "{}",
  },
  function (error, response, data) {
    if (error) {
      $done({});
      return;
    }
    $done({
      response: {
        status: 200,
        headers: { "Content-Type": "application/json" },
        body: data,
      },
    });
  }
);
