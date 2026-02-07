"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
export default function FormEditKategori({ kategori, onSuccess }) {
  const [namaKategori, setNamaKategori] = useState(kategori.nama_kategori);
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("id_kategori", kategori.id_kategori);
      formData.append("nama_kategori", namaKategori);
      const response = await axios.put("/api/kategori", formData);
      toast.success(response.data.message || "Data berhasil diupdate");
      onSuccess && onSuccess();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Gagal mengupdate kategori");
    }
  };

  return (
    <Card className={"w-160"}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Edit Kategori</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldSet>
            <Field>
              <FieldLabel htmlFor="nama_kategori">Nama Kategori</FieldLabel>
              <FieldContent>
                <Input
                  id="nama_kategori"
                  type="text"
                  value={namaKategori}
                  onChange={(e) => setNamaKategori(e.target.value)}
                  name="nama_kategori"
                  placeholder="Kesehatan"
                  required
                />
              </FieldContent>
            </Field>
            <Button type="submit">Tambahkan</Button>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}
