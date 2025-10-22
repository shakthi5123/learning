import ProjectCarousel from "@/components/ProjectCarousel";

export default function ProjectsPage() {
  return (
    <main className="bg-black text-white">
      <section className="text-center py-20">
        <h1 className="text-5xl font-extrabold tracking-wider">Our Projects</h1>
        <p className="mt-4 text-gray-400 text-lg">
          From computer screens to big screens — our work leaves a mark.
        </p>
      </section>

      <ProjectCarousel
        title="International"
        description="Global collaborations — cinematic precision without borders."
        images={[
          "/main-project/international/p1.jpeg",
          "/main-project/international/p2.jpeg",
          "/main-project/international/p3.jpeg",
          "/main-project/international/p4.jpeg",
          "/main-project/international/p5.jpg",
          "/main-project/international/p6.jpeg",
        ]}
      />

      <ProjectCarousel
        title="OTT Originals"
        description="Seamless VFX for streaming masterpieces."
        images={[
          "/main-project/ott/p1.jpeg",
          "/main-project/ott/p2.jpeg",
          "/main-project/ott/p3.jpeg",
          "/main-project/ott/p4.jpg",
        ]}
      />

      <ProjectCarousel
        title="Commercials"
        description="Visual storytelling that sells, stuns, and stays."
        images={[
          "/project/b1.jpeg",
          "/project/b1.jpeg",
          "/project/b1.jpeg",
          "/project/b1.jpeg",
        ]}
      />

      <ProjectCarousel
        title="Domestic"
        description="Proudly crafting visuals for Indian cinema’s biggest hits."
        images={[
          "/main-project/domestic/p1.jpeg",
          "/main-project/domestic/p2.jpeg",
          "/main-project/domestic/p3.jpeg",
          "/main-project/domestic/p4.jpeg",
          "/main-project/domestic/p5.jpeg",
          "/main-project/domestic/p6.jpeg",
        ]}
      />
    </main>
  );
}