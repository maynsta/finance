"use client"

import { useState } from "react"
import { Plus, TrendingUp, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { NumberInput } from "@/components/number-input"

interface Entry {
  id: string
  date: string
  description: string
  amount: number
  type: "income" | "expense"
}

export function DiaryView() {
  const [entries, setEntries] = useState<Entry[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [newEntry, setNewEntry] = useState({
    description: "",
    amount: 0,
    type: "expense" as "income" | "expense",
  })

  const addEntry = () => {
    if (newEntry.description && newEntry.amount > 0) {
      setEntries([
        {
          id: Date.now().toString(),
          date: new Date().toISOString().split("T")[0],
          description: newEntry.description,
          amount: newEntry.amount,
          type: newEntry.type,
        },
        ...entries,
      ])
      setNewEntry({ description: "", amount: 0, type: "expense" })
      setIsOpen(false)
    }
  }

  const totalIncome = entries.filter((e) => e.type === "income").reduce((sum, e) => sum + e.amount, 0)
  const totalExpense = entries.filter((e) => e.type === "expense").reduce((sum, e) => sum + e.amount, 0)
  const balance = totalIncome - totalExpense

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Geld-Tagebuch</h1>
          <p className="text-muted-foreground">Verfolge deine täglichen Ein- und Ausgaben</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-[30px] h-12 px-6 gap-2">
              <Plus className="w-5 h-5" />
              Neuer Eintrag
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-[30px]">
            <DialogHeader>
              <DialogTitle>Neuen Eintrag hinzufügen</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="type">Typ</Label>
                <Select
                  value={newEntry.type}
                  onValueChange={(value: "income" | "expense") => setNewEntry({ ...newEntry, type: value })}
                >
                  <SelectTrigger className="rounded-[30px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Einnahme</SelectItem>
                    <SelectItem value="expense">Ausgabe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Beschreibung</Label>
                <Input
                  id="description"
                  placeholder="Wofür?"
                  value={newEntry.description}
                  onChange={(e) => setNewEntry({ ...newEntry, description: e.target.value })}
                  className="rounded-[30px]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Betrag (€)</Label>
                <NumberInput
                  value={newEntry.amount}
                  onChange={(value) => setNewEntry({ ...newEntry, amount: value })}
                  min={0}
                  step={1}
                  placeholder="0.00"
                />
              </div>
              <Button onClick={addEntry} className="w-full rounded-[30px] h-12">
                Hinzufügen
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <Card className="p-6 rounded-[30px]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-[30px] bg-accent flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="text-sm text-muted-foreground">Einnahmen</span>
          </div>
          <p className="text-2xl font-bold text-card-foreground">€{totalIncome.toFixed(2)}</p>
        </Card>

        <Card className="p-6 rounded-[30px]">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-[30px] bg-accent flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-accent-foreground" />
            </div>
            <span className="text-sm text-muted-foreground">Ausgaben</span>
          </div>
          <p className="text-2xl font-bold text-card-foreground">€{totalExpense.toFixed(2)}</p>
        </Card>

        <Card className="p-6 rounded-[30px] bg-primary text-primary-foreground">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm">Saldo</span>
          </div>
          <p className="text-2xl font-bold">€{balance.toFixed(2)}</p>
        </Card>
      </div>

      <div className="space-y-3">
        {entries.map((entry) => (
          <Card key={entry.id} className="p-5 rounded-[30px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-[30px] flex items-center justify-center ${
                    entry.type === "income"
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {entry.type === "income" ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="font-semibold text-card-foreground">{entry.description}</h3>
                  <p className="text-sm text-muted-foreground">
                    {new Date(entry.date).toLocaleDateString("de-DE", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div
                className={`text-xl font-bold ${
                  entry.type === "income" ? "text-card-foreground" : "text-card-foreground"
                }`}
              >
                {entry.type === "income" ? "+" : "-"}€{entry.amount.toFixed(2)}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
