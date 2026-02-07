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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, Camera, Eye, Pen, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import FormEditKategori from "./form/edit";

export default function KategoriTable({ kategori, onSuccess }) {
  const [showEdit, setShowEdit] = useState(false);
  const [edit, setEdit] = useState(null);
  const deleteItem = async (id) => {
    try {
      await axios.delete(`/api/kategori/${id}`);
      onSuccess();
      toast.success("Kategori berhasil dihapus");
    } catch (error) {
      console.log(error);
    }
  };
  // const asc = () => {};
  return (
    <>
      <Table>
        <TableHeader className={"bg-white"}>
          <TableRow>
            <TableHead
              className={"text-center flex items-center justify-center gap-2"}
            >
              No
              <button>
                <ArrowUp size={18} />
              </button>
              <button>
                <ArrowDown size={18} />
              </button>
            </TableHead>
            <TableHead>Id</TableHead>
            <TableHead>Nama Kategori</TableHead>
            <TableHead>Tanggal Dibuat</TableHead>
            <TableHead className={"text-center"}>Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {kategori.map((item, i) => (
            <TableRow key={i}>
              <TableCell className={"border-r text-center"}>{i + 1}</TableCell>
              <TableCell>{item.id_kategori}</TableCell>
              <TableCell>{item.nama_kategori}</TableCell>
              <TableCell>
                {new Date(item.createdAt)
                  .toISOString()
                  .slice(0, 16)
                  .replace("T", " ")}
              </TableCell>
              <TableCell className={"flex gap-2 items-center justify-center"}>
                <Button
                  variant="secondary"
                  onClick={() => {
                    (setShowEdit(true), setEdit(item));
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
                        onClick={() => deleteItem(item.id_kategori)}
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
      <AnimatePresence>
        {showEdit && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEdit(false)}
              className="fixed inset-0 bg-black/50 z-20"
            />
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ ease: "easeInOut", duration: 0.4 }}
              className="absolute mx-auto z-30 translate-x-1/2 top-1/2"
            >
              <FormEditKategori kategori={edit} onSuccess={onSuccess} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
