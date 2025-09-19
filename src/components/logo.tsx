import Image from 'next/image';
import React from 'react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 p-2">
      <Image
        src="https://imagizer.imageshack.com/img921/2318/HfXfUo.png"
        alt="FireExpense Logo"
        width={32}
        height={32}
        className="h-8 w-8"
      />
      <h1 className="text-xl font-bold text-foreground">
        FireExpense
      </h1>
    </div>
  );
}
