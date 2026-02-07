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
import { useEffect, useState } from "react";
import { toast } from "sonner";
export default function FormTambahBarang() {
  const [status, setStatus] = useState("tersedia");
  const router = useRouter();
  const [kategori, setKategori] = useState([]);
  const [selectedKategori, setSelectedKategori] = useState("");

  useEffect(() => {
    try {
      axios.get("/api/kategori").then((res) => {
        setKategori(res.data);
      });
    } catch (e) {
      console.log(e);
    }
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!e.target.photo.files[0]) {
      toast.error("Gambar harus dipilih");
      return;
    }

    if (
      !e.target.photo.files[0].name.endsWith(".jpg") &&
      !e.target.photo.files[0].name.endsWith(".png") &&
      !e.target.photo.files[0].name.endsWith(".jpeg")
    ) {
      toast.error("Gambar harus jpg/png/jpeg");
      return;
    }

    if (!selectedKategori) {
      toast.error("Kategori harus dipilih");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("nama_barang", e.target.nama_barang.value);
      formData.append("id_kategori", selectedKategori);
      formData.append("harga_barang", e.target.harga_barang.value);
      formData.append("keterangan_barang", e.target.keterangan_barang.value);
      formData.append("stok_barang", e.target.stok_barang.value);
      formData.append("exp_barang", e.target.exp_barang.value);
      formData.append("status_ketersediaan", status);
      formData.append("photo", e.target.photo.files[0]);

      const response = await axios.post("/api/barang", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success(response.data.message || "Data berhasil ditambahkan");
      router.push("/admin/barang");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Gagal menambahkan barang");
    }
  };

  return (
    <Card className={"w-160"}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Tambah Barang</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldSet>
            <Field>
              <FieldLabel htmlFor="nama_barang">Nama Barang</FieldLabel>
              <FieldContent>
                <InputGroup>
                  <InputGroupInput
                    id="nama_barang"
                    type="text"
                    name="nama_barang"
                    placeholder="Sabun Mandi"
                    required
                  />
                </InputGroup>
              </FieldContent>
            </Field>
            <Field>
              <FieldLabel htmlFor="photo">Foto Barang</FieldLabel>
              <FieldContent>
                <Input
                  id="photo"
                  type="file"
                  name="photo"
                  placeholder="Foto Barang"
                  accept="image/*"
                  required
                />
              </FieldContent>
            </Field>
            <Field>
              <FieldLabel>Kategori</FieldLabel>
              <Select
                value={selectedKategori}
                onValueChange={setSelectedKategori}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih Kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup className="font-instrument-sans">
                    {kategori.map((item) => (
                      <SelectItem
                        key={item.id_kategori}
                        value={String(item.id_kategori)}
                      >
                        {item.nama_kategori}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="harga_barang">Harga Barang</FieldLabel>
              <FieldContent>
                <InputGroup>
                  <InputGroupInput
                    id="harga_barang"
                    type="number"
                    name="harga_barang"
                    placeholder="20.000"
                    required
                  />
                </InputGroup>
              </FieldContent>
            </Field>
            <Field>
              <FieldLabel htmlFor="exp_barang">Tanggal Kadaluarsa</FieldLabel>
              <FieldContent>
                <Input
                  type={"date"}
                  id="exp_barang"
                  name="exp_barang"
                  required
                />
              </FieldContent>
            </Field>
            <Field>
              <FieldLabel>Status Ketersediaan</FieldLabel>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup className={"font-instrument-sans"}>
                    <SelectItem value="tersedia">Tersedia</SelectItem>
                    <SelectItem value="tidak_tersedia">
                      Tidak tersedia
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="stok_barang">Stok Barang</FieldLabel>
              <FieldContent>
                <InputGroup>
                  <InputGroupInput
                    id="stok_barang"
                    type="number"
                    name="stok_barang"
                    placeholder="10"
                    required
                  />
                </InputGroup>
              </FieldContent>
            </Field>
            <Field>
              <FieldLabel htmlFor="keterangan_barang">Keterangan</FieldLabel>
              <FieldContent>
                <InputGroup>
                  <InputGroupTextarea
                    id="keterangan_barang"
                    type="text"
                    name="keterangan_barang"
                    placeholder="Max 100 karakter"
                    className={"h-15"}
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
