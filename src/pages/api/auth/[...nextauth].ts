// src/pages/api/auth/[...nextauth].ts

import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import axios from "axios";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "select_account",
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        try {
          const apiUrl =
            process.env.NEXT_PUBLIC_API_URL || process.env.NEXTAUTH_URL;
          const backendRes = await axios.post(
            `${apiUrl}/auth/google-login`,
            {
              email: profile.email,
              name: profile.name,
              profileImage: profile.picture,
            }
          );
          token.api_jwt = backendRes.data.access_token;
        } catch (error) {
          console.error("Backend Google login failed:", error);
        }
        token.id = profile.sub;
        token.email = profile.email;
        token.name = profile.name;
        token.picture = profile.picture;
      }
      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
      session.user.email = token.email;
      session.user.name = token.name;
      session.user.image = token.picture;
      session.api_jwt = token.api_jwt || null;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);