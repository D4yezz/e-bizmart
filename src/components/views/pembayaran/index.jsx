"use client";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function Pembayaran() {
  // const { data: session, status } = useSession();
  // console.log(session, status);
  const [pembayaran, setPembayaran] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    axios.get("/api").then((res) => {
      setPembayaran(res.data);
      setLoading(false);
    });
  }, []);
  return (
    <>
      <h1>Welcome to E-Bizmart</h1>
      {loading && <p>Loading...</p>}
      <ul>
        {pembayaran.map((item) => (
          <li key={item.id_pembayaran}>{item.nama_pembayaran}</li>
        ))}
      </ul>
    </>
  );
}
