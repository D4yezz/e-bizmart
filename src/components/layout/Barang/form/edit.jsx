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
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
export default function FormEditBarang() {
  const { id } = useParams();
  const [status, setStatus] = useState("tersedia");
  const router = useRouter();
  const [kategori, setKategori] = useState([]);
  const [selectedKategori, setSelectedKategori] = useState("");
  const [barang, setBarang] = useState(null);
  const [foto, setFoto] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (id) {
      const getBarang = async () => {
        try {
          axios.get(`/api/barang/${id}`).then((res) => {
            setBarang(res.data);
            setSelectedKategori(String(res.data.id_kategori));
            setStatus(res.data.status_ketersediaan);
          });
        } catch (e) {
          console.log(e);
        }
      };
      getBarang();
    }
  }, [id]);

  useEffect(() => {
    try {
      axios.get("/api/kategori").then((res) => {
        setKategori(res.data);
      });
    } catch (e) {
      console.log(e);
    }
  }, []);
  const handleFileChange = (e) => {
    const f = e.target.files?.[0] || null;
    setFoto(f);
    if (f) {
      const url = URL.createObjectURL(f);
      setPreview(url);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (e.target.photo.files[0]) {
      if (
        !e.target.photo.files[0].name.endsWith(".jpg") &&
        !e.target.photo.files[0].name.endsWith(".png") &&
        !e.target.photo.files[0].name.endsWith(".jpeg")
      ) {
        toast.error("Gambar harus jpg/png/jpeg");
        return;
      }
    }

    if (!selectedKategori) {
      toast.error("Kategori harus dipilih");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("kode_barang", id);
      formData.append("nama_barang", e.target.nama_barang.value);
      formData.append("id_kategori", selectedKategori);
      formData.append("harga_barang", e.target.harga_barang.value);
      formData.append("keterangan_barang", e.target.keterangan_barang.value);
      formData.append("stok_barang", e.target.stok_barang.value);
      formData.append("exp_barang", e.target.exp_barang.value);
      formData.append("status_ketersediaan", status);
      formData.append("photo", foto);

      const response = await axios.put(`/api/barang/${id}`, formData);

      toast.success(response.data.message || "Data berhasil ditambahkan");
      router.push("/admin/barang");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Gagal menambahkan barang");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBarang((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    console.log(barang);
    console.log(kategori);
    console.log(barang?.kategori.nama_kategori);
  }, [barang, kategori, selectedKategori]);

  return (
    <Card className={"w-160"}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          Edit {barang?.nama_barang}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldSet className={"w-full"}>
            <Field>
              <FieldLabel htmlFor="nama_barang">Nama Barang</FieldLabel>
              <FieldContent>
                <Input
                  id="nama_barang"
                  type="text"
                  name="nama_barang"
                  placeholder="Sabun Mandi"
                  value={barang?.nama_barang || ""}
                  onChange={handleChange}
                  required
                />
              </FieldContent>
            </Field>
            <Field>
              <FieldLabel htmlFor="photo">Foto Barang</FieldLabel>
              <FieldLabel htmlFor="photo">
                {preview ? (
                  <Image
                    src={preview}
                    alt="Preview"
                    width={400}
                    height={400}
                    className="w-38 h-30 object-cover rounded"
                  />
                ) : barang?.photo ? (
                  <Image
                    src={barang.photo}
                    alt={barang.nama_barang || "Foto barang"}
                    width={400}
                    height={400}
                    className="w-38 h-30 object-cover rounded"
                  />
                ) : (
                  <div className="w-38 h-30 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
                    Tidak ada gambar
                  </div>
                )}
              </FieldLabel>
              <FieldContent>
                <Input
                  id="photo"
                  type="file"
                  name="photo"
                  placeholder="Foto Barang"
                  accept="image/*"
                  onChange={handleFileChange}
                  required={!barang?.photo}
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
                    value={barang?.harga_barang || ""}
                    onChange={handleChange}
                    required
                  />
                </InputGroup>
              </FieldContent>
            </Field>
            <Field>
              <FieldLabel htmlFor="exp_barang">Tanggal Kadaluarsa</FieldLabel>
              <FieldContent>
                <Input
                  type="date"
                  id="exp_barang"
                  name="exp_barang"
                  value={
                    barang?.exp_barang ? barang.exp_barang.slice(0, 10) : ""
                  }
                  onChange={handleChange}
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
                    value={barang?.stok_barang || ""}
                    onChange={handleChange}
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
                    value={barang?.keterangan_barang || ""}
                    onChange={handleChange}
                    required
                  />
                </InputGroup>
              </FieldContent>
            </Field>
            <div className="flex w-120 gap-4">
              <Button
                onClick={() => router.back()}
                type="button"
                variant="destructive"
                className={"w-1/2"}
              >
                Cancel
              </Button>
              <Button type="submit" className={"bg-sky-600 w-1/2"}>
                Simpan
              </Button>
            </div>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}
