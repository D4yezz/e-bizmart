import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Separator } from "@/components/ui/separator";
import axios from "axios";
import { CirclePlus, X } from "lucide-react";
import { getToken } from "next-auth/jwt";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function FormBuy() {
  const { id } = useParams();
  const { data: session } = useSession();
  const [barang, setBarang] = useState(null);
  const [allBarang, setAllBarang] = useState([]);
  const [selectedBarang, setSelectedBarang] = useState([
    {
      kode_barang: id,
      harga_barang: 0,
      quantity: 1,
    },
  ]);
  // const [selectedBarang, setSelectedBarang] = useState("");
  const [pembayaran, setPembayaran] = useState([]);
  const [selectedPembayaran, setSelectedPembayaran] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [totalHarga, setTotalHarga] = useState(0);
  // const [barangLain, setBarangLain] = useState([]);
  const getAllBarang = async () => {
    try {
      axios.get("/api/barang").then((res) => {
        setAllBarang(res.data);
      });
    } catch (error) {
      console.error(error);
    }
  };
  const getBarang = async () => {
    try {
      axios.get(`/api/barang/${id}`).then((res) => {
        setBarang(res.data);
      });
    } catch (error) {
      console.error(error);
    }
  };
  const getPembayaran = async () => {
    try {
      axios.get(`/api/pembayaran`).then((res) => {
        setPembayaran(res.data);
      });
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getAllBarang();
    getBarang();
    getPembayaran();
  }, [id]);

  const tambahBarang = () => {
    setSelectedBarang((prev) => [
      ...prev,
      {
        id_barang: "",
        harga_barang: 0,
        quantity: 1,
      },
    ]);
  };

  const handleBarangChange = (index, value) => {
    const barangDipilih = allBarang.find(
      (b) => String(b.kode_barang) === value,
    );

    const updated = [...selectedBarang];
    updated[index] = {
      kode_barang: value,
      harga_barang: barangDipilih?.harga_barang || 0,
    };

    setSelectedBarang(updated);
  };

  const getAvailableBarang = (currentIndex) => {
    const usedIds = selectedBarang
      .filter((_, i) => i !== currentIndex)
      .map((item) => item.kode_barang);

    return allBarang.filter(
      (barang) => !usedIds.includes(String(barang.kode_barang)),
    );
  };
  const handleChange = (e) => {
    const { name, value } = e.target;

    setBarang((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleQuantityChange = (index, value) => {
    const updated = [...selectedBarang];
    updated[index].quantity = Number(value);
    setSelectedBarang(updated);
  };

  useEffect(() => {
    const total = selectedBarang.reduce((sum, item) => {
      return sum + item.harga_barang * item.quantity;
    }, 0);

    setTotalHarga(total);
  }, [selectedBarang]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedPembayaran) {
      toast.error("Pembayaran harus dipilih");
      return;
    }

    try {
      const formData = new FormData();

      for (let i = 0; i < selectedBarang.length; i++) {
        const totalSatuan = selectedBarang[i].harga_barang * quantity;
        const formDetail = new FormData();
        formDetail.append("kode_barang", selectedBarang);
        formDetail.append("id_user", session.user.id);
        formDetail.append("jumlah_barang", quantity);
        formDetail.append("harga_satuan", selectedBarang[i].harga_barang);
        formDetail.append("total", totalSatuan);
        const responseDetail = await axios.post(
          `/api/detail-transaksi`,
          formDetail,
        );
        const totalBayar = () => {
          const total = selectedBarang[i].harga_barang * quantity;
          setTotalHarga(total);
          return total;
        };
      }
      formData.append("id_pembayaran", selectedPembayaran);
      formData.append("id_user", session.user.id);
      formData.append("total_harga", totalHarga);

      const response = await axios.post(`/api/penjualan`, formData);

      // const kurangiStok = await axios.put(`/api/barang/${id}`, {});

      toast.success(response.data.message || "Produk berhasil dibeli");
      router.push("/barang");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Gagal membeli");
    }
  };

  return (
    <Card className={"w-160"}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Isi Form</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldSet>
            {/* <Field>
              <FieldLabel>Nama Barang</FieldLabel>
              <Select value={selectedBarang} onValueChange={setSelectedBarang}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih Barang" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup className="font-instrument-sans">
                    {allBarang.map((item) => (
                      <SelectItem
                        key={item.kode_barang}
                        value={String(item.kode_barang)}
                      >
                        {item.nama_barang}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field> */}
            {selectedBarang.map((item, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardAction
                    onClick={() =>
                      setSelectedBarang((prev) =>
                        prev.filter((_, i) => i !== index),
                      )
                    }
                    className={"cursor-pointer"}
                  >
                    <X />
                  </CardAction>
                </CardHeader>
                <CardContent className={"space-y-4"}>
                  <Field>
                    <FieldLabel>Nama Barang {index + 1}</FieldLabel>
                    <Select
                      value={item.kode_barang}
                      onValueChange={(value) =>
                        handleBarangChange(index, value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Barang" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup className="font-instrument-sans">
                          {getAvailableBarang(index).map((barang) => (
                            <SelectItem
                              key={barang.kode_barang}
                              value={String(barang.kode_barang)}
                            >
                              {barang.nama_barang}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="quantity">Quantity</FieldLabel>
                    <FieldContent>
                      <InputGroup>
                        <InputGroupInput
                          id="quantity"
                          type="number"
                          name="quantity"
                          placeholder="10"
                          value={item.quantity}
                          onChange={(e) =>
                            handleQuantityChange(index, e.target.value)
                          }
                          required
                        />
                      </InputGroup>
                    </FieldContent>
                  </Field>
                </CardContent>
              </Card>
            ))}
            <Button
              type="button"
              onClick={tambahBarang}
              disabled={selectedBarang.length >= allBarang.length}
            >
              <CirclePlus /> Tambah barang lainnya
            </Button>

            {/* <Field>
              <FieldLabel htmlFor="harga_barang">
                Harga Satuan Barang
              </FieldLabel>
              <FieldContent>
                <InputGroup>
                  <InputGroupInput
                    id="harga_barang"
                    type="number"
                    name="harga_barang"
                    placeholder="20.000"
                    value={barang?.harga_barang}
                    onChange={handleChange}
                    required
                  />
                </InputGroup>
              </FieldContent>
            </Field> */}
            <Field>
              <FieldLabel>Nama Pembayaran</FieldLabel>
              <Select
                value={selectedPembayaran}
                onValueChange={setSelectedPembayaran}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih Pembayaran" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup className="font-instrument-sans">
                    {pembayaran.map((item) => (
                      <SelectItem
                        key={item.id_pembayaran}
                        value={String(item.id_pembayaran)}
                      >
                        {item.nama_pembayaran}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            {/* <Field>
              <FieldLabel htmlFor="quantity">Quantity</FieldLabel>
              <FieldContent>
                <InputGroup>
                  <InputGroupInput
                    id="quantity"
                    type="number"
                    name="quantity"
                    placeholder="10"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                  />
                </InputGroup>
              </FieldContent>
            </Field> */}
            <Field>
              <FieldLabel htmlFor="total_harga">Total Harga</FieldLabel>
              <FieldContent>
                <InputGroup>
                  <InputGroupInput
                    id="total_harga"
                    type="number"
                    name="total_harga"
                    value={totalHarga}
                    readOnly
                  />
                </InputGroup>
              </FieldContent>
            </Field>

            <Button type="submit">Beli</Button>
          </FieldSet>
        </form>
      </CardContent>
    </Card>
  );
}
