import { useState, useCallback } from "react";
import { trpc } from "@/providers/trpc";

const SPOTIFY_CLIENT_ID = "6e04ab88b20b417fab92e6607f064899";

// PKCE helpers
function generateRandomString(length: number): string {
  const possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const values = crypto.getRandomValues(new Uint8Array(length));
  return values.reduce((acc, x) => acc + possible[x % possible.length], "");
}

async function sha256(plain: string): Promise<ArrayBuffer> {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return window.crypto.subtle.digest("SHA-256", data);
}

function base64encode(input: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(input)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function useSpotify() {
  const [isConnecting, setIsConnecting] = useState(false);
  const connectMutation = trpc.spotify.connect.useMutation();

  const redirectUri = `${window.location.origin}/dashboard`;

  const initiateAuth = useCallback(async () => {
    setIsConnecting(true);

    // PKCE: generate code verifier and challenge
    const codeVerifier = generateRandomString(64);
    const hashed = await sha256(codeVerifier);
    const codeChallenge = base64encode(hashed);

    // Store code verifier for later
    localStorage.setItem("spotify_code_verifier", codeVerifier);

    const scope = "user-top-read user-read-private user-read-email";

    const params = new URLSearchParams({
      client_id: SPOTIFY_CLIENT_ID,
      response_type: "code",
      redirect_uri: redirectUri,
      scope,
      code_challenge_method: "S256",
      code_challenge: codeChallenge,
    });

    window.location.href = `https://accounts.spotify.com/authorize?${params.toString()}`;
  }, [redirectUri]);

  const handleCallback = useCallback(
    async (code: string): Promise<{ matched: any[]; unmatched: any[] } | null> => {
      const codeVerifier = localStorage.getItem("spotify_code_verifier");
      if (!codeVerifier) return null;

      setIsConnecting(true);
      try {
        // Exchange code for token (client-side)
        const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            client_id: SPOTIFY_CLIENT_ID,
            grant_type: "authorization_code",
            code,
            redirect_uri: redirectUri,
            code_verifier: codeVerifier,
          }),
        });

        if (!tokenRes.ok) throw new Error("Token exchange failed");
        const tokenData = await tokenRes.json();
        const accessToken = tokenData.access_token;

        // Send access token to server — matches existing artists AND inserts new ones
        const result = await connectMutation.mutateAsync({ accessToken });

        localStorage.removeItem("spotify_code_verifier");
        return result as any;
      } catch (e) {
        console.error("Spotify connect error:", e);
        return null;
      } finally {
        setIsConnecting(false);
      }
    },
    [redirectUri, connectMutation]
  );

  return {
    initiateAuth,
    handleCallback,
    isConnecting,
  };
}
