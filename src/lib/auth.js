// import NextAuth from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import { prisma } from "./prisma";
// import { PrismaAdapter } from "@auth/prisma-adapter";
// import bcrypt from "bcrypt";

// export const { auth, handlers } = NextAuth({
//   // adapter: PrismaAdapter(prisma),
//   session: {
//     strategy: "jwt",
//   },
//   providers: [
//     Credentials({
//       name: "Credentials",
//       credentials: {
//         email: { label: "Email", type: "email" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials) {
//         if (!credentials?.email || !credentials?.password) return null;

//         const user = await prisma.user.findUnique({
//           where: { email: credentials.email },
//         });

//         if (!user) return null;

//         const isValid = await bcrypt.compare(
//           credentials.password,
//           user.password,
//         );

//         if (!isValid) return null;

//         return {
//           id: user.id,
//           name: user.name,
//           email: user.email,
//         };
//       },
//     }),
//   ],
//   pages: {
//     signIn: "/login",
//   },

//   // providers: [
//   //   Credentials({
//   //     credentials: {
//   //       email: {},
//   //       password: {},
//   //     },
//   //     authorize: async (credentials, req) => {
//   //       const user = await prisma.user.findFirst({
//   //         where: { email: credentials.email, password: credentials.password },
//   //       });

//   //       if (!user) throw new Error("Invalid credentials");
//   //       return user;

//   //       // const res = await fetch("http://localhost:3000/api/auth/login", {
//   //       //   method: "POST",
//   //       //   headers: {
//   //       //     "Content-Type": "application/json",
//   //       //   },
//   //       //   body: JSON.stringify(credentials),
//   //       // });
//   //       // const user = await res.json();
//   //       // return user;

//   //       // const email = "admin@gmail.com";
//   //       // const password = "12345";
//   //       // if (credentials.email === email && credentials.password === password) {
//   //       //   return { email, password };
//   //       // } else {
//   //       //   throw new Error("Salah Login");
//   //       // }
//   //     },
//   //   }),
//   // ],
// });
