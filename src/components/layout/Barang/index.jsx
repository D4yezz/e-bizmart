"use client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axios from "axios";
import { Camera, Eye, Pen, Trash2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function BarangTable() {
  const router = useRouter();
  const [barang, setBarang] = useState([]);
  const [sortBy, setSortBy] = useState("kode_barang");
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [search, setSearch] = useState("");
  const [totalPages, setTotalPages] = useState(1);
  const [kategori, setKategori] = useState([]);
  const [selectedKategori, setSelectedKategori] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const getBarang = async () => {
    try {
      const res = await axios.get("/api/barang", {
        params: {
          page,
          limit,
          search,
          startDate,
          endDate,
          sortBy,
          order,
          ...(selectedKategori && { id_kategori: selectedKategori }),
        },
      });

      setBarang(res.data.data);
      setTotalPages(res.data.totalPages);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    const getKategori = async () => {
      try {
        const res = await axios.get("/api/kategori");
        setKategori(res.data);
      } catch (e) {
        console.log(e);
      }
    };
    getKategori();
  }, []);

  useEffect(() => {
    (async () => {
      await getBarang();
    })();
  }, [page, search, sortBy, order, selectedKategori, startDate, endDate]);
  const deleteItem = async (id) => {
    try {
      await axios.delete(`/api/barang/${id}`);
      getBarang();
      toast.success("Barang berhasil dihapus");
    } catch (error) {
      console.log(error);
    }
  };
  const handleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setOrder("asc");
    }
  };

  return (
    <>
      <div className="flex w-full justify-between items-center">
        <Input
          className={"bg-white w-40 my-8 text-black"}
          placeholder="Search barang..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <div className="flex gap-3">
          <Select
            className={"bg-white text-black font-instrument-sans"}
            value={selectedKategori}
            onValueChange={setSelectedKategori}
          >
            <SelectTrigger>
              <SelectValue
                placeholder="Pilih Kategori"
                className={
                  "bg-white text-black font-instrument-sans placeholder:text-white"
                }
              />
            </SelectTrigger>
            <SelectContent
              className={"bg-white text-black font-instrument-sans"}
            >
              <SelectItem value={"all"}>Semua</SelectItem>

              {kategori.map((item) => (
                <SelectItem
                  key={item.id_kategori}
                  value={String(item.id_kategori)}
                >
                  {item.nama_kategori}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            type="date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setPage(1);
            }}
          />

          <Input
            type="date"
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setPage(1);
            }}
          />
          <Button
            variant="destructive"
            onClick={() => {
              setStartDate("");
              setEndDate("");
              setSelectedKategori("");
            }}
          >
            Hapus Filter
          </Button>
        </div>
      </div>

      <Table>
        <TableHeader className={"bg-white"}>
          <TableRow>
            <TableHead className={"text-center"}>No</TableHead>
            <TableHead
              className={"cursor-pointer"}
              onClick={() => handleSort("kode_barang")}
            >
              Kode
            </TableHead>
            <TableHead>Foto</TableHead>
            <TableHead>Nama Barang</TableHead>
            <TableHead>Harga</TableHead>
            <TableHead>Kategori</TableHead>
            <TableHead>Keterangan</TableHead>
            <TableHead>Stok</TableHead>
            <TableHead>Expired</TableHead>
            <TableHead>Ketersediaan</TableHead>
            <TableHead>Tanggal Input</TableHead>
            <TableHead className={"text-center"}>Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {barang.map((item, i) => (
            <TableRow key={i} className={"h-20"}>
              <TableCell className={"border-r text-center"}>{i + 1}</TableCell>
              <TableCell className={"pl-4"}>{item.kode_barang}</TableCell>
              <TableCell>
                {item.photo !== null ? (
                  <Image
                    src={item.photo}
                    alt={item.nama_barang}
                    width={"70"}
                    height={"70"}
                  />
                ) : (
                  <Camera />
                )}
              </TableCell>
              <TableCell>{item.nama_barang}</TableCell>
              <TableCell>Rp. {item.harga_barang.toLocaleString()}</TableCell>
              <TableCell>{item.kategori.nama_kategori}</TableCell>
              <TableCell>{item.keterangan_barang}</TableCell>
              <TableCell>{item.stok_barang}</TableCell>
              <TableCell>
                {new Date(item.exp_barang).toLocaleDateString()}
              </TableCell>
              <TableCell className={"capitalize"}>
                {item.status_ketersediaan.split("_").join(" ")}
              </TableCell>
              <TableCell>
                {new Date(item.createdAt).toLocaleString("id-ID", {
                  timeZone: "Asia/Jakarta",
                  hour12: false,
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </TableCell>
              <TableCell
                className={"flex h-full gap-2 items-center justify-center"}
              >
                <Button
                  onClick={() => router.push(`/barang/${item.kode_barang}`)}
                >
                  <Eye />
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    router.push(`/admin/barang/${item.kode_barang}/edit`);
                  }}
                >
                  <Pen />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive">
                      <Trash2 />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className={"font-instrument-sans"}>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Are you absolutely sure?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently
                        delete your account from our servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => deleteItem(item.kode_barang)}
                      >
                        Continue
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <div className="flex justify-center gap-2 mt-4">
        <Button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </Button>

        <span className="px-4 py-2">
          Page {page} of {totalPages}
        </span>

        <Button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </div>
    </>
  );
}
