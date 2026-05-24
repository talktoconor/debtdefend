interface Address {
  name: string;
  address_line1: string;
  address_line2?: string;
  address_city: string;
  address_state: string;
  address_zip: string;
}

interface LobLetterResponse {
  id: string;
  url: string;
  expected_delivery_date: string;
  tracking_number: string | null;
}

if (!process.env.LOB_API_KEY) {
  throw new Error("LOB_API_KEY environment variable is not set");
}

const LOB_API_BASE = "https://api.lob.com/v1";

async function lobRequest<T>(
  endpoint: string,
  body: Record<string, unknown>
): Promise<T> {
  const response = await fetch(`${LOB_API_BASE}${endpoint}`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${process.env.LOB_API_KEY}:`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(
      `Lob API error: ${error.error?.message || response.statusText}`
    );
  }

  return response.json() as Promise<T>;
}

export async function sendCertifiedMail(
  to: Address,
  from: Address,
  htmlContent: string
): Promise<LobLetterResponse> {
  const letter = await lobRequest<LobLetterResponse>("/letters", {
    to: {
      name: to.name,
      address_line1: to.address_line1,
      address_line2: to.address_line2,
      address_city: to.address_city,
      address_state: to.address_state,
      address_zip: to.address_zip,
    },
    from: {
      name: from.name,
      address_line1: from.address_line1,
      address_line2: from.address_line2,
      address_city: from.address_city,
      address_state: from.address_state,
      address_zip: from.address_zip,
    },
    file: htmlContent,
    color: false,
    double_sided: true,
    address_placement: "top_first_page",
    mail_type: "usps_first_class",
    extra_service: "certified",
    return_envelope: true,
  });

  return letter;
}
