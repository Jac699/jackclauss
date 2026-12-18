import Image from "next/image";

export default function HomePage() {
  return (
    <section className="viewer">
      <div className="hero">
        <Image
          src="/home.jpeg"
          alt=""
          fill
          priority
          quality={80}
          sizes="(max-width: 720px) 100vw, 820px"
          className="heroImg"
          draggable={false}
        />
      </div>
    </section>
  );
}
