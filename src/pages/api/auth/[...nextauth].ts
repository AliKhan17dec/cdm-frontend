// src/pages/api/auth/[...nextauth].ts
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: { params: { prompt: "select_account" } },
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account && profile) {
        // Keep basic user info only; no backend token here
        token.id = (profile as any).sub;
        token.email = (profile as any).email;
        token.name = (profile as any).name;
        token.picture = (profile as any).picture;
      }
      return token;
    },
    async session({ session, token }) {
      // expose user info only
      (session.user as any).id = token.id;
      (session.user as any).email = token.email;
      (session.user as any).name = token.name;
      (session.user as any).image = token.picture;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

export default NextAuth(authOptions);
