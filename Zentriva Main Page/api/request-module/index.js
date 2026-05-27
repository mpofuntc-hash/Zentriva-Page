const MAX_FIELD_LENGTH = 2000;

function clean(value) {
  return String(value || "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, MAX_FIELD_LENGTH);
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

module.exports = async function requestModule(context, req) {
  const body = req.body || {};
  const request = {
    name: clean(body.name),
    email: clean(body.email).toLowerCase(),
    industry: clean(body.industry),
    module: clean(body.module),
    problem: clean(body.problem),
    consent: Boolean(body.consent),
    receivedAt: new Date().toISOString(),
  };

  if (
    request.name.length < 2 ||
    !isEmail(request.email) ||
    !request.industry ||
    request.problem.length < 20 ||
    !request.consent
  ) {
    context.res = {
      status: 400,
      headers: { "Content-Type": "application/json" },
      body: {
        message: "Please provide your name, valid email, industry, problem details, and consent.",
      },
    };
    return;
  }

  context.log("Zentriva module request", request);

  if (process.env.MODULE_REQUEST_WEBHOOK_URL) {
    try {
      const headers = {
        "Content-Type": "application/json",
      };

      if (process.env.MODULE_REQUEST_WEBHOOK_SECRET) {
        headers.Authorization = `Bearer ${process.env.MODULE_REQUEST_WEBHOOK_SECRET}`;
      }

      const workflowResponse = await fetch(process.env.MODULE_REQUEST_WEBHOOK_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(request),
      });

      if (!workflowResponse.ok) {
        context.log.warn("Module request workflow returned a non-success status", {
          status: workflowResponse.status,
        });
      }
    } catch (error) {
      context.log.warn("Module request workflow forwarding failed", error.message);
    }
  }

  context.res = {
    status: 202,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
    body: {
      message: "Request received. Zentriva will review the module opportunity and follow up.",
    },
  };
};
