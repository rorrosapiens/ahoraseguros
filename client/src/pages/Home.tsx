import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useState } from "react";
import InsurersCarousel from "@/components/InsurersCarousel";
import ServicesSection from "@/components/ServicesSection";
import { toast } from "sonner";

export default function Home() {
  const [tipoSeguro, setTipoSeguro] = useState("");
  const [codigoPostal, setCodigoPostal] = useState("");

  const handleCotizar = () => {
    if (!tipoSeguro || !codigoPostal) {
      toast.error("Por favor completa todos los campos");
      return;
    }
    toast.success("¡Gracias! Nos pondremos en contacto contigo pronto para tu cotización.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navegación */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-[5%] py-6 flex justify-between items-center">
          <a href="/" className="text-2xl font-black text-primary uppercase tracking-tight">
            {APP_TITLE}
          </a>
          <Button 
            variant="default" 
            className="rounded-full px-6 py-3 font-semibold text-sm hover:scale-105 transition-transform"
            onClick={() => toast.info("Área de clientes próximamente")}
          >
            Área de Clientes
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-[5%] min-h-[90vh] flex flex-col justify-center max-w-7xl mx-auto w-full">
        <div className="mb-10">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-primary leading-[0.95] tracking-tighter mb-8">
            SEGUROS<br />SIN COMPLICACIONES.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
            Cotiza, compara y contrata en segundos. La plataforma inteligente para proteger tu futuro con el respaldo que ya conoces.
          </p>
        </div>

        {/* Formulario de Cotización */}
        <div className="bg-white rounded-3xl p-3 shadow-xl grid grid-cols-1 md:grid-cols-4 gap-5 max-w-5xl">
          <div className="md:col-span-1">
            <Select value={tipoSeguro} onValueChange={setTipoSeguro}>
              <SelectTrigger className="w-full h-14 bg-muted/50 border-none rounded-xl text-base">
                <SelectValue placeholder="Tipo de Seguro" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">Seguro de Automóviles</SelectItem>
                <SelectItem value="gastos-medicos">Gastos Médicos</SelectItem>
                <SelectItem value="ahorro-retiro-deducible">Ahorro para el Retiro (Deducible)</SelectItem>
                <SelectItem value="ahorro-retiro-no-deducible">Ahorro para el Retiro (No Deducible)</SelectItem>
                <SelectItem value="ahorro-educacion">Ahorro para la Educación</SelectItem>
                <SelectItem value="ahorro-empresas">Ahorro para Empresas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {tipoSeguro === "auto" && (
            <>
              <div className="md:col-span-1">
                <Select>
                  <SelectTrigger className="w-full h-14 bg-muted/50 border-none rounded-xl text-base">
                    <SelectValue placeholder="Marca del Auto" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nissan">Nissan</SelectItem>
                    <SelectItem value="chevrolet">Chevrolet</SelectItem>
                    <SelectItem value="volkswagen">Volkswagen</SelectItem>
                    <SelectItem value="toyota">Toyota</SelectItem>
                    <SelectItem value="honda">Honda</SelectItem>
                    <SelectItem value="mazda">Mazda</SelectItem>
                    <SelectItem value="ford">Ford</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="md:col-span-1">
                <Select>
                  <SelectTrigger className="w-full h-14 bg-muted/50 border-none rounded-xl text-base">
                    <SelectValue placeholder="Año" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2025">2025</SelectItem>
                    <SelectItem value="2024">2024</SelectItem>
                    <SelectItem value="2023">2023</SelectItem>
                    <SelectItem value="2022">2022</SelectItem>
                    <SelectItem value="2021">2021</SelectItem>
                    <SelectItem value="2020">2020</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          <div className={tipoSeguro === "auto" ? "md:col-span-1" : "md:col-span-2"}>
            <Input
              type="text"
              placeholder="Código Postal"
              value={codigoPostal}
              onChange={(e) => setCodigoPostal(e.target.value)}
              className="w-full h-14 bg-muted/50 border-none rounded-xl text-base px-5"
            />
          </div>

          <Button
            onClick={handleCotizar}
            className="md:col-span-1 h-14 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl font-bold text-lg hover:-translate-y-1 transition-all shadow-lg hover:shadow-accent/30"
          >
            COTIZAR AHORA
          </Button>
        </div>
      </section>

      {/* Banner de Aseguradoras */}
      <InsurersCarousel />

      {/* Sección de Servicios */}
      <ServicesSection />
    </div>
  );
}
