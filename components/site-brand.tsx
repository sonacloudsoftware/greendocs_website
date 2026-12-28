'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Leaf } from 'lucide-react'

import { getSiteLogoSrc } from '@/lib/assets/logo'

function BrandWordmark() {
  return (
    <span className="text-xl font-bold tracking-[-0.03em] text-primary">
      Green Vault <span className="text-ink">APP</span>
    </span>
  )
}

function BrandFallback() {
  return (
    <>
      <span className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Leaf size={20} strokeWidth={2.5} />
      </span>
      <BrandWordmark />
    </>
  )
}

export function SiteBrand({ href = '/' }: { href?: string }) {
  const [logoFailed, setLogoFailed] = useState(false)

  const content = logoFailed ? (
    <BrandFallback />
  ) : (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={getSiteLogoSrc()}
        alt=""
        width={56}
        height={56}
        className="h-12 w-auto shrink-0"
        onError={() => setLogoFailed(true)}
      />
      <BrandWordmark />
    </>
  )

  if (href.startsWith('#')) {
    return (
      <a href={href} className="flex items-center gap-1.5" aria-label="Green Vault App — início">
        {content}
      </a>
    )
  }

  return (
    <Link href={href} className="flex items-center gap-1.5" aria-label="Green Vault App — início">
      {content}
    </Link>
  )
}
