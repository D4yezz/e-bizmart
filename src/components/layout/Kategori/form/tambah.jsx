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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
export default function FormTambahKategori({onSuccess}) {
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("nama_kategori", e.target.nama_kategori.value);

      const response = await axios.post("/api/kategori", formData);

      toast.success(response.data.message || "Data berhasil ditambahkan");
      onSuccess && onSuccess();
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Gagal menambahkan kategori",
      );
    }
  };

  return (
    <Card className={"w-160"}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Tambah Kategori</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldSet>
            <Field>
              <FieldLabel htmlFor="nama_kategori">Nama Kategori</FieldLabel>
              <FieldContent>
                <InputGroup>
                  <InputGroupInput
                    id="nama_kategori"
                    type="text"
                    name="nama_kategori"
                    placeholder="Kesehatan"
                    required
                  />
                </InputGroup>
              </FieldContent>
            </Field>
            <Button type="submit">Tambahkan</Button>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}
