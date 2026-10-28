type RouteContext = {
  params: Promise<{ username: string }>;
};

export async function GET(request: Request, { params }: RouteContext) {
  const { username } = await params;
  const token = process.env.GITHUB_TOKEN;

  console.log("GitHub token loaded:", Boolean(token));

  if (!token) {
    return Response.json(
      { message: "GITHUB_TOKEN is missing from .env.local" },
      { status: 500 },
    );
  }

  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    },
  );

  const data = await response.json();

  if (!response.ok) {
    return Response.json(
      { message: data.message ?? "GitHub request failed" },
      { status: response.status },
    );
  }

  return Response.json(data);
}
