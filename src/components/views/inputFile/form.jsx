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
import { Camera } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
export default function FormTambahGambar() {
  const router = useRouter();
  // const [barang, setBarang] = useState(null);
  const [preview, setPreview] = useState("/placeholder.png");
  const [uploadedUrl, setUploadedUrl] = useState(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (
      !file.name.endsWith(".jpg") &&
      !file.name.endsWith(".png") &&
      !file.name.endsWith(".jpeg")
    ) {
      toast.error("Gambar harus jpg/png/jpeg");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post("/api/media", formData);

      setUploadedUrl(res.data.url);
      setPreview(res.data.url);
    } catch (err) {
      console.error(err);
      toast.error("Upload gagal");
    }
  };

  const handleCancel = async () => {
    try {
      if (uploadedUrl) {
        await axios.delete("/api/media", {
          data: { url: uploadedUrl },
        });
      }

      router.back();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!uploadedUrl) {
      toast.error("Upload gambar dulu");
      return;
    }

    try {
      const response = await axios.post("/api/tambah-media", {
        nama_media: e.target.nama_media.value,
        url: uploadedUrl,
      });

      toast.success(response.data.message);
      router.push("/admin/barang");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Gagal menambahkan data");
    }
  };

  //   const handleChange = (e) => {
  //     const { name, value } = e.target;

  //     setBarang((prev) => ({
  //       ...prev,
  //       [name]: value,
  //     }));
  //   };
  //   const handleChangePage = () => {
  //     const url = window.location.href;
  //     if(!url){

  //     }
  //   };
  //   console.log(window.location.href);
  useEffect(() => {
    if (!window.location.href) {
      axios.delete("/api/media", {
        data: { url: uploadedUrl },
      });
    }
  }, []);

  return (
    <Card className={"w-160"}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Tambah Barang</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldSet className={"w-full"}>
            <Field>
              <FieldLabel htmlFor="nama_media">Nama Barang</FieldLabel>
              <FieldContent>
                <Input
                  id="nama_media"
                  type="text"
                  name="nama_media"
                  placeholder="Sabun Mandi"
                  //   onChange={handleChange}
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
                    alt={"tes"}
                    width={400}
                    height={400}
                    className="w-38 h-30 object-cover rounded"
                  />
                ) : (
                  <div className=" size-20 border rounded-md flex items-center justify-center">
                    <Camera className="w-6 h-6" />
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
                />
              </FieldContent>
            </Field>
            <div className="flex w-120 gap-4">
              <Button
                type="button"
                onClick={handleCancel}
                variant="destructive"
                className={"w-1/2"}
              >
                Cancel
              </Button>

              <Button type="submit" className={"bg-sky-600 w-1/2"}>
                Tambahkan
              </Button>
            </div>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}
