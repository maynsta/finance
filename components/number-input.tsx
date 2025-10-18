"use client"

import type React from "react"

import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface NumberInputProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  placeholder?: string
  className?: string
}

export function NumberInput({
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  placeholder = "0.00",
  className = "",
}: NumberInputProps) {
  const handleIncrement = () => {
    const newValue = value + step
    if (max === undefined || newValue <= max) {
      onChange(newValue)
    }
  }

  const handleDecrement = () => {
    const newValue = value - step
    if (newValue >= min) {
      onChange(newValue)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number.parseFloat(e.target.value) || 0
    if (newValue >= min && (max === undefined || newValue <= max)) {
      onChange(newValue)
    }
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={handleDecrement}
        disabled={value <= min}
        className="rounded-[30px] w-12 h-12 flex-shrink-0 bg-transparent"
      >
        <Minus className="w-5 h-5" />
      </Button>
      <Input
        type="number"
        value={value || ""}
        onChange={handleInputChange}
        placeholder={placeholder}
        className="rounded-[30px] text-center"
        min={min}
        max={max}
        step={step}
      />
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={handleIncrement}
        disabled={max !== undefined && value >= max}
        className="rounded-[30px] w-12 h-12 flex-shrink-0"
      >
        <Plus className="w-5 h-5" />
      </Button>
    </div>
  )
}
