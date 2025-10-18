"use client"

import { useState } from "react"
import { Plus, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { NumberInput } from "@/components/number-input"

interface Debt {
  id: string
  name: string
  amount: number
  paid: number
  settled: boolean
}

export function DebtsView() {
  const [debts, setDebts] = useState<Debt[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [newDebt, setNewDebt] = useState({ name: "", amount: 0 })

  const addDebt = () => {
    if (newDebt.name && newDebt.amount > 0) {
      setDebts([
        ...debts,
        {
          id: Date.now().toString(),
          name: newDebt.name,
          amount: newDebt.amount,
          paid: 0,
          settled: false,
        },
      ])
      setNewDebt({ name: "", amount: 0 })
      setIsOpen(false)
    }
  }

  const updatePaid = (id: string, paid: number) => {
    setDebts(debts.map((debt) => (debt.id === id ? { ...debt, paid, settled: paid >= debt.amount } : debt)))
  }

  const toggleSettled = (id: string) => {
    setDebts(debts.map((debt) => (debt.id === id ? { ...debt, settled: !debt.settled } : debt)))
  }

  const deleteDebt = (id: string) => {
    setDebts(debts.filter((debt) => debt.id !== id))
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Schulden</h1>
          <p className="text-muted-foreground">Verwalte deine offenen Schulden</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-[30px] h-12 px-6 gap-2">
              <Plus className="w-5 h-5" />
              Neue Schuld
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-[30px]">
            <DialogHeader>
              <DialogTitle>Neue Schuld hinzufügen</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Wer schuldet dir Geld?"
                  value={newDebt.name}
                  onChange={(e) => setNewDebt({ ...newDebt, name: e.target.value })}
                  className="rounded-[30px]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Betrag (€)</Label>
                <NumberInput
                  value={newDebt.amount}
                  onChange={(value) => setNewDebt({ ...newDebt, amount: value })}
                  min={0}
                  step={1}
                  placeholder="0.00"
                />
              </div>
              <Button onClick={addDebt} className="w-full rounded-[30px] h-12">
                Hinzufügen
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {debts.map((debt) => (
          <Card key={debt.id} className="p-6 rounded-[30px]">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xl font-semibold text-card-foreground">{debt.name}</h3>
                  {debt.settled && (
                    <span className="px-3 py-1 rounded-[30px] bg-accent text-accent-foreground text-sm font-medium">
                      Abgerechnet
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div>
                    <span className="text-muted-foreground">Gesamt: </span>
                    <span className="font-semibold text-card-foreground">€{debt.amount.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Bezahlt: </span>
                    <span className="font-semibold text-card-foreground">€{debt.paid.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Offen: </span>
                    <span className="font-semibold text-card-foreground">€{(debt.amount - debt.paid).toFixed(2)}</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <NumberInput
                    value={debt.paid}
                    onChange={(value) => updatePaid(debt.id, value)}
                    min={0}
                    max={debt.amount}
                    step={1}
                    placeholder="Betrag"
                    className="w-64"
                  />
                  <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{
                        width: `${Math.min((debt.paid / debt.amount) * 100, 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-2 ml-6">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => toggleSettled(debt.id)}
                  className="rounded-[30px] w-12 h-12"
                >
                  <Check className="w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => deleteDebt(debt.id)}
                  className="rounded-[30px] w-12 h-12"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
