"use client";

import { useState } from "react";
import { contacts as initialContacts, type Contact } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table, TableBody, TableCell, TableHead,
  TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Search, Plus, Mail, Phone } from "lucide-react";

export default function ContactsPage() {
  const [contacts, setContacts] = useState(initialContacts);
  const [search, setSearch]     = useState("");
  const [open, setOpen]         = useState(false);
  const [form, setForm]         = useState<Partial<Contact>>({});

  const filtered = contacts.filter(
    (c) =>
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase())
  );

  function handleAdd() {
    if (!form.firstName) return;
    const newContact: Contact = {
      id: `c${Date.now()}`,
      firstName: form.firstName ?? "",
      lastName:  form.lastName  ?? "",
      email:     form.email     ?? "",
      phone:     form.phone     ?? "",
      company:   form.company   ?? "",
      jobTitle:  form.jobTitle  ?? "",
      source:    form.source    ?? "Manual",
      tags:      [],
      score:     50,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setContacts([newContact, ...contacts]);
    setForm({});
    setOpen(false);
  }

  const scoreColor = (s: number) =>
    s >= 80 ? "text-green-600" : s >= 60 ? "text-yellow-600" : "text-gray-400";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Contacts</h1>
          <p className="text-sm text-gray-500">{contacts.length} contacts</p>
        </div>
        <Button onClick={() => setOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" /> Add Contact
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search contacts…"
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-white overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead>Name</TableHead>
              <TableHead className="hidden md:table-cell">Company</TableHead>
              <TableHead className="hidden lg:table-cell">Email</TableHead>
              <TableHead className="hidden lg:table-cell">Phone</TableHead>
              <TableHead>Tags</TableHead>
              <TableHead className="text-center">Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((c) => (
              <TableRow key={c.id} className="hover:bg-gray-50">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {c.firstName[0]}{c.lastName?.[0] ?? ""}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{c.firstName} {c.lastName}</p>
                      <p className="text-xs text-gray-400">{c.jobTitle}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-sm">{c.company}</TableCell>
                <TableCell className="hidden lg:table-cell text-sm">
                  <a href={`mailto:${c.email}`} className="flex items-center gap-1 text-indigo-600 hover:underline">
                    <Mail className="w-3 h-3" />{c.email}
                  </a>
                </TableCell>
                <TableCell className="hidden lg:table-cell text-sm">
                  <span className="flex items-center gap-1 text-gray-600">
                    <Phone className="w-3 h-3" />{c.phone}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {c.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <span className={`text-sm font-bold ${scoreColor(c.score)}`}>{c.score}</span>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-10 text-gray-400">
                  No contacts found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Add Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add Contact</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <Input placeholder="First name *" value={form.firstName ?? ""} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
            <Input placeholder="Last name"   value={form.lastName  ?? ""} onChange={(e) => setForm({ ...form, lastName:  e.target.value })} />
            <Input placeholder="Email"       value={form.email     ?? ""} onChange={(e) => setForm({ ...form, email:     e.target.value })} className="col-span-2" />
            <Input placeholder="Phone"       value={form.phone     ?? ""} onChange={(e) => setForm({ ...form, phone:     e.target.value })} />
            <Input placeholder="Company"     value={form.company   ?? ""} onChange={(e) => setForm({ ...form, company:   e.target.value })} />
            <Input placeholder="Job title"   value={form.jobTitle  ?? ""} onChange={(e) => setForm({ ...form, jobTitle:  e.target.value })} className="col-span-2" />
          </div>
          <DialogFooter className="mt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
