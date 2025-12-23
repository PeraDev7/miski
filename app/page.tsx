import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import ContentSection from "@/components/ContentSection";
import Philosophy from "@/components/Philosophy";
import Footer from "@/components/Footer";
import GalleryMarquee from "@/components/GalleryMarquee";
import ParallaxSection from "@/components/ParallaxSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] selection:bg-gold selection:text-black">
      <Header />
      
      <Hero />
      
      <Story />

      {/* Parallax Divider 1: Ingredienti/Raw Material */}
      <ParallaxSection 
        imageSrc="https://images.unsplash.com/photo-1599021406821-495209c13b2c?q=80&w=1920&auto=format&fit=crop" 
        text="MATERIA PRIMA ECCELLENTE"
      />
      
      <div id="chef">
        <ContentSection 
            title="CREATORI DI SAPORI"
            subtitle="LO CHEF"
            text={[
                "Dalle origini peruviane del nostro Chef Julio Cesar Cabrera e dalla sua voglia di sperimentare, nasce una nuova cucina.",
                "Combinazioni innovative per unire le diverse culture, sapori autentici per deliziare ogni palato e tanta creatività per valorizzare ogni materia prima come merita."
            ]}
            imageSrc="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=1000&auto=format&fit=crop" // Chef plating art
            imageAlt="Chef Julio Cesar Cabrera al lavoro"
        />
      </div>

      <GalleryMarquee />

      <div id="location">
        <ContentSection 
            title="IL PRIMO TRA I LUOGHI INCANTEVOLI"
            subtitle="MISKI"
            text={[
                "Una posizione unica sulle Torricelle, nelle colline intorno a Verona, circondati dal verde e dal silenzio, affacciati su un paesaggio incantevole.",
                "Pochi minuti dal cuore di Verona per trovarsi in un posto inaspettato, dove nella bella stagione sarà possibile apprezzare gli spazi all'aperto e durante l'inverno godere della vista dal dehor.",
                "Fuori dalla città, restando in città."
            ]}
            imageSrc="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&auto=format&fit=crop" // Elegant dining with view/atmosphere
            imageAlt="Vista sulle Torricelle Verona"
            reversed={true}
        />
      </div>

      {/* Parallax Divider 2: Atmosphere */}
      <ParallaxSection 
        imageSrc="https://images.unsplash.com/photo-1505935428862-770b6f24f629?q=80&w=1920&auto=format&fit=crop" 
      />

      <div id="prenota">
        <Philosophy />
      </div>

      <Footer />
    </main>
  );
}
