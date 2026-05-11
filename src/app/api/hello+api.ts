export async function GET(request: Request) {
  return Response.json({ message: "Hello from your Expo Backend!" });
}

export async function POST(request: Request) {
  const body = await request.json();
  return Response.json({ 
    message: "Data received!",
    data: body 
  });
}
