"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

/* UI Components (ervan uitgaande dat deze in je project staan) */
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

/* ---------------- SCHEMA ---------------- */
const contactSchema = z.object({
  name: z.string().min(2, "Naam moet minstens 2 tekens bevatten"),
  email: z.string().email("Ongeldig e-mailadres"),
  subject: z.string().min(3, "Onderwerp is verplicht"),
  message: z.string().min(10, "Bericht moet minstens 10 tekens bevatten"),
})

type ContactFormValues = z.infer<typeof contactSchema>

/* ---------------- COMPONENT ---------------- */
export default function ContactPage() {
  const [loading, setLoading] = React.useState(false)

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  })

  async function onSubmit(_: ContactFormValues) {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    alert("Uw bericht is succesvol verzonden naar de redactie.")
    form.reset()
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] antialiased font-serif">
      {/* Navigatie (Consistent met artikelen) */}
      <div className="h-1 bg-[#e30613] w-full" />
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="/" className="font-sans font-black text-3xl tracking-tighter uppercase text-[#e30613] hover:opacity-80 transition">
              DS
            </a>
            <div className="hidden md:block h-6 w-[1px] bg-gray-200 mx-2" />
            <span className="hidden md:block font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              Klantenservice
            </span>
          </div>
          <div className="flex items-center gap-6 font-sans text-[11px] font-bold uppercase tracking-widest">
            <a href="/" className="text-gray-400 hover:text-black transition">Home</a>
            <a href="/about" className="text-gray-400 hover:text-black transition">Over ons</a>
            <span className="relative text-[#e30613] after:content-[''] after:absolute after:-bottom-5 after:left-0 after:w-full after:h-1 after:bg-[#e30613]">Contact</span>
          </div>
        </div>
      </nav>

      <main className="max-w-[1100px] mx-auto bg-white shadow-[0_0_50px_rgba(0,0,0,0.02)] min-h-screen">
        <header className="pt-16 pb-8 px-6 md:px-24 border-b border-gray-50">
          <div className="max-w-3xl mx-auto text-center md:text-left">
            <h1 className="font-sans text-4xl md:text-6xl font-black leading-[1.1] mb-6 tracking-tight text-gray-900 uppercase">
              Contacteer de <br /><span className="text-[#e30613]">Redactie</span>
            </h1>
            <p className="font-serif text-xl text-gray-500 leading-relaxed italic">
              Hebt u een vraag voor de Technocraat, een tip voor de redactie of een opmerking over onze digitale editie? Wij horen het graag van u.
            </p>
          </div>
        </header>

        <div className="px-6 md:px-24 py-16">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              {/* Naam en Email in Grid op Desktop */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="font-sans font-bold uppercase text-[11px] tracking-widest text-gray-400">Naam</Label>
                  <Input 
                    {...form.register("name")} 
                    className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0"
                    placeholder="Uw volledige naam"
                  />
                  {form.formState.errors.name && (
                    <p className="text-[11px] font-sans font-bold text-[#e30613] uppercase tracking-tighter">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label className="font-sans font-bold uppercase text-[11px] tracking-widest text-gray-400">E-mailadres</Label>
                  <Input 
                    type="email" 
                    {...form.register("email")} 
                    className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0"
                    placeholder="naam@voorbeeld.be"
                  />
                  {form.formState.errors.email && (
                    <p className="text-[11px] font-sans font-bold text-[#e30613] uppercase tracking-tighter">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Onderwerp */}
              <div className="space-y-2">
                <Label className="font-sans font-bold uppercase text-[11px] tracking-widest text-gray-400">Onderwerp</Label>
                <Input 
                  {...form.register("subject")} 
                  className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0"
                  placeholder="Waar gaat uw bericht over?"
                />
                {form.formState.errors.subject && (
                  <p className="text-[11px] font-sans font-bold text-[#e30613] uppercase tracking-tighter">
                    {form.formState.errors.subject.message}
                  </p>
                )}
              </div>

              {/* Bericht */}
              <div className="space-y-2">
                <Label className="font-sans font-bold uppercase text-[11px] tracking-widest text-gray-400">Uw Bericht</Label>
                <Textarea 
                  rows={6} 
                  {...form.register("message")} 
                  className="rounded-none border-gray-200 focus:border-[#e30613] focus:ring-0 font-serif text-lg"
                  placeholder="Schrijf hier uw opmerking of vraag..."
                />
                {form.formState.errors.message && (
                  <p className="text-[11px] font-sans font-bold text-[#e30613] uppercase tracking-tighter">
                    {form.formState.errors.message.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button 
                type="submit"
                className="w-full md:w-auto px-12 py-6 bg-black hover:bg-[#e30613] text-white rounded-none font-sans font-black uppercase tracking-[0.2em] transition-all duration-300 disabled:bg-gray-200" 
                disabled={loading}
              >
                {loading ? "Verzenden..." : "Bericht Verzenden"}
              </Button>
            </form>

            <div className="mt-20 pt-12 border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-12 text-sm text-gray-500">
              <div className="space-y-4">
                <h4 className="font-sans font-black text-black uppercase tracking-widest">Klantenservice</h4>
                <p>Maandag — Vrijdag: 08:00 tot 16:00<br />Zaterdag: 09:00 tot 12:00</p>
              </div>
              <div className="space-y-4">
                <h4 className="font-sans font-black text-black uppercase tracking-widest">Adres</h4>
                <p>De Standaard Redactie<br />Gossetlaan 30, 1702 Groot-Bijgaarden</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-12 text-center font-sans text-[10px] text-gray-400 uppercase tracking-[0.2em]">
        © 2026 De Standaard • Een passie voor de feiten
      </footer>
    </div>
  )
}
