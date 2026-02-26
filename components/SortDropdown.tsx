'use client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface SortDropdownProps {
  options?: { label: string; value: string }[]
}

export default function SortDropdown({
  options = [
    { label: 'Featured', value: 'featured' },
    { label: 'Price: Low to High', value: 'low' },
    { label: 'Price: High to Low', value: 'high' },
    { label: 'Newest', value: 'new' }
  ]
}: Partial<SortDropdownProps>) {
  return (
    <Select defaultValue={options[0]?.value || 'featured'}>
      <SelectTrigger className="w-56 rounded-full">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
