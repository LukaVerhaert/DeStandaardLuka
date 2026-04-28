"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"

export default function LoginPage() {
  const [loading, setLoading] = React.useState(false)

  async function mockSubmit(e: React.FormEvent, actionName: string) {
    e.preventDefault()
    setLoading(true)
    try {
      await new Promise((r) => setTimeout(r, 1200))
      toast.success(`${actionName} succesvol uitgevoerd!`)
    } catch {
      toast.error(`Fout bij ${actionName}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] antialiased font-serif">
      {/* Top Bar & Navigatie */}
      <div className="h-1 bg-[#e30613] w-full" />
      <nav className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <a href="/" className="font-sans font-black text-3xl tracking-tighter uppercase text-[#e30613]">
            DS
          </a>
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            Mijn Standaard
          </span>
        </div>
      </nav>

      <main className="max-w-[1100px] mx-auto py-16 px-6 md:px-24">
        <div className="max-w-md mx-auto bg-white p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.03)] border border-gray-50">
          
          <header className="text-center mb-10">
            <h1 className="font-sans text-3xl font-black uppercase tracking-tight mb-2">Welkom</h1>
            <p className="text-gray-500 italic text-sm">Beheer uw abonnement en lees onbeperkt</p>
          </header>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="flex w-full border-b border-gray-100 bg-transparent rounded-none h-auto p-0 mb-8">
              <TabsTrigger 
                value="login" 
                className="flex-1 font-sans text-[11px] font-bold uppercase tracking-widest py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-[#e30613] data-[state=active]:text-[#e30613] data-[state=active]:bg-transparent"
              >
                Inloggen
              </TabsTrigger>
              <TabsTrigger 
                value="register" 
                className="flex-1 font-sans text-[11px] font-bold uppercase tracking-widest py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-[#e30613] data-[state=active]:text-[#e30613] data-[state=active]:bg-transparent"
              >
                Registreren
              </TabsTrigger>
              <TabsTrigger 
                value="forgot" 
                className="flex-1 font-sans text-[11px] font-bold uppercase tracking-widest py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-[#e30613] data-[state=active]:text-[#e30613] data-[state=active]:bg-transparent"
              >
                Herstel
              </TabsTrigger>
            </TabsList>

            {/* LOGIN */}
            <TabsContent value="login" className="space-y-6 focus-visible:outline-none">
              <form onSubmit={(e) => mockSubmit(e, 'Login')} className="space-y-5">
                <div className="space-y-2">
                  <Label className="font-sans font-bold uppercase text-[10px] tracking-widest text-gray-400">E-mailadres</Label>
                  <Input type="email" required className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0" />
                </div>
                <div className="space-y-2">
                  <Label className="font-sans font-bold uppercase text-[10px] tracking-widest text-gray-400">Wachtwoord</Label>
                  <Input type="password" required className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0" />
                </div>
                <Button className="w-full bg-black hover:bg-[#e30613] text-white rounded-none font-sans font-black uppercase tracking-widest py-6 transition-all" disabled={loading}>
                  {loading ? "Laden..." : "Aanmelden"}
                </Button>
              </form>
            </TabsContent>

            {/* REGISTER */}
            <TabsContent value="register" className="space-y-6 focus-visible:outline-none">
              <form onSubmit={(e) => mockSubmit(e, 'Registratie')} className="space-y-5">
                <div className="space-y-2">
                  <Label className="font-sans font-bold uppercase text-[10px] tracking-widest text-gray-400">E-mailadres</Label>
                  <Input type="email" required className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0" />
                </div>
                <div className="space-y-2">
                  <Label className="font-sans font-bold uppercase text-[10px] tracking-widest text-gray-400">Wachtwoord</Label>
                  <Input type="password" required className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0" />
                </div>
                <div className="space-y-2">
                  <Label className="font-sans font-bold uppercase text-[10px] tracking-widest text-gray-400">Bevestig Wachtwoord</Label>
                  <Input type="password" required className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0" />
                </div>
                <Button className="w-full bg-black hover:bg-[#e30613] text-white rounded-none font-sans font-black uppercase tracking-widest py-6 transition-all" disabled={loading}>
                  {loading ? "Account maken..." : "Account aanmaken"}
                </Button>
              </form>
            </TabsContent>

            {/* FORGOT PASSWORD */}
            <TabsContent value="forgot" className="space-y-6 focus-visible:outline-none">
              <div className="mb-6">
                <p className="text-sm text-gray-500 italic leading-relaxed">
                  Vul uw e-mailadres in. U ontvangt een link om een nieuw wachtwoord aan te maken.
                </p>
              </div>
              <form onSubmit={(e) => mockSubmit(e, 'Wachtwoord Herstel')} className="space-y-5">
                <div className="space-y-2">
                  <Label className="font-sans font-bold uppercase text-[10px] tracking-widest text-gray-400">E-mailadres</Label>
                  <Input type="email" required className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0" />
                </div>
                <Button className="w-full bg-[#e30613] hover:bg-black text-white rounded-none font-sans font-black uppercase tracking-widest py-6 transition-all" disabled={loading}>
                  {loading ? "Verzenden..." : "Herstellink verzenden"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <footer className="mt-12 pt-6 border-t border-gray-50 text-center">
            <p className="text-[10px] font-sans text-gray-400 uppercase tracking-widest font-bold">
              © 2026 De Standaard
            </p>
          </footer>
        </div>
      </main>
    </div>
  )
}