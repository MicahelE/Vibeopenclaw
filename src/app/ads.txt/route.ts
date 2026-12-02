// ponytail: route, not public/ — deploy doesn't copy public/ into the standalone build
export const dynamic = "force-static";

export function GET() {
  return new Response("google.com, pub-4608802325704654, DIRECT, f08c47fec0942fa0\n", {
    headers: { "Content-Type": "text/plain" },
  });
}
