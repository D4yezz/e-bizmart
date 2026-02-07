"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { getSession, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function UserView() {
  // const session = await getSession();
  // if (!session) redirect("/auth/login");
  // console.log("ini session", session)

  // const [users, setUsers] = useState([])
  // const [loading, setLoading] = useState(true);
  const { data: session, status } = useSession();

  // useEffect(() => {
  //   if (status === "authenticated") {
  //     axios
  //       .get("/api/users")
  //       .then((res) => {
  //         setUsers(res.data);
  //         setLoading(false);
  //       })
  //       .catch(() => {
  //         toast.error("Data gagal dimuat");
  //         console.error("Data gagal dimuat", error);
  //       })
  //       .finally(() => {
  //         setLoading(false);
  //       });
  //   }
  //   // try {
  //   //   axios.get("/api/users").then((res) => {
  //   //     setUsers(res.data);
  //   //     setLoading(false);
  //   //   });
  //   // } catch {
  //   //   toast.error('Data gagal dimuat')
  //   // }finally{
  //   //   setLoading(false)
  //   // }
  // }, [status]);
  if (status === "loading") return <p>Loading...</p>;

  return (
    <>
      <div className="flex flex-col items-center justify-center gap-3 font-instrument-sans">
        <h1 className="text-3xl font-bold">Informasi User</h1>
        <div className="flex gap-2">
          <div className="flex flex-col gap-2">
            {status === "authenticated" ? (
              <>
                <h1>Nama : {session.user.name}</h1>
                {/* <p>Username : {session.user.}</p> */}
                <h3>Email : {session.user.email}</h3>
                <Button onClick={() => signOut({ callbackUrl: "/auth/login" })}>
                  Logout
                </Button>
              </>
            ) : (
              <Link
                href="/auth/login"
                className="px-4 py-2 font-semibold bg-white text-black flex items-center justify-center rounded-md"
              >
                Login
              </Link>
            )}
            {status === "unauthenticated" && <h3>Not Authenticated</h3>}
          </div>
        </div>
      </div>
    </>
  );
}
